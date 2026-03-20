"use client";

import { useParams, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { Product } from "@/types/product";
import { getProductById } from "@/lib/api/product";
import Galeria from "@/components/Galeria";
import styles from "./ProductDetail.module.css";

export default function ProductDetail() {
  const { id } = useParams();
  const router = useRouter();

  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!id) return;
    getProductById(String(id))
      .then(setProduct)
      .finally(() => setLoading(false));
  }, [id]);

  if (loading) return <h2>Cargando producto...</h2>;
  if (!product) return <h2>Producto no encontrado</h2>;

  return (
    <div className={styles.container}>
      <button 
        onClick={() => router.back()} 
        className={styles.backButton}
      >
        ← Volver al listado
      </button>

      <div className={styles.grid}>
        <Galeria images={product.images} title={product.title} />

        <div>
          <span className={styles.badge}>
            {product.category}
          </span>
          <h1 className={styles.title}>{product.title}</h1>
          {product.brand && <h3 className={styles.brand}>Marca: {product.brand}</h3>}
          
          <p className={styles.price}>
            {product.price}€
          </p>
          
          <div className={styles.stockBox}>
            <p>
              <strong>Disponibilidad:</strong> {product.stock > 0 ? `${product.stock} en stock` : "Agotado"}
              {product.stock > 0 && product.stock < 10 && (
                <span className={styles.lowStock}>Falta poco para que se acabe el stock</span>
              )}
            </p>
          </div>

          <p><strong>Valoración:</strong> ⭐ {product.rating} / 5</p>
          {product.weight && <p><strong>Peso:</strong> {product.weight}g</p>}
          
          <div className={styles.descriptionBox}>
            <h3>Descripción:</h3>
            <p>{product.description}</p>
          </div>
        </div>
      </div>
    </div>
  );
}