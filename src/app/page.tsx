"use client";

import { useEffect, useState } from "react";
import { Product } from "@/types/product";
import { getAllProducts } from "@/lib/api/product";
import SearchBar from "@/components/Searchbar";
import ProductCard from "@/components/ProductCard";
import CardWrapper from "@/components/CardWrapper";
import styles from "./Home.module.css";

export default function Home() {
  const [products, setProducts] = useState<Product[]>([]);
  const [searchQuery, setSearchQuery] = useState("");

  useEffect(() => {
    getAllProducts().then(setProducts);
  }, []);

  const filteredProducts = products.filter((product) =>
    product.title.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className={styles.container}>
      <h1>Buscador de productos</h1>
      
      <SearchBar setSearchQuery={setSearchQuery} />
      
      <p style={{ marginBottom: "20px", color: "gray" }}>
        Mostrando {filteredProducts.length} producto/s buscados.
      </p>

      <div className={styles.grid}>
        {filteredProducts.map((product) => (
          <CardWrapper key={product.id}>
            <ProductCard product={product} />
          </CardWrapper>
        ))}
      </div>
    </div>
  );
}