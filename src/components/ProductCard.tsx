import Link from "next/link";
import { Product } from "@/types/product";
import styles from "./ProductCard.module.css";

const ProductCard = ({ product }: { product: Product }) => {
  return (
    <div className={styles.card}>
      <img src={product.thumbnail} alt={product.title} className={styles.image} />
      
      <span className={styles.badge}>
        {product.category}
      </span>
      
      <h3 className={styles.title}>{product.title}</h3>
      <p className={styles.price}>{product.price}€</p>
      
      <Link href={`/product/${product.id}`} className={styles.button}>
        Detalles del producto my G
      </Link>
    </div>
  );
};

export default ProductCard;