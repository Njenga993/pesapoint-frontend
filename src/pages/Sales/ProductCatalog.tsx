// src/pages/Sales/ProductCatalog.tsx
import styles from "./ProductCatalog.module.css";

interface Product {
  id: number;
  name: string;
  price: number;
  stock: number;
  category_name?: string;
  sku?: string;
}

interface ProductCatalogProps {
  products: Product[];
  onAddToCart: (product: Product) => void;
}

export default function ProductCatalog({ products, onAddToCart }: ProductCatalogProps) {
  return (
    <div className={styles.catalogContainer}>
      <div className={styles.productGrid}>
        {products.map(product => (
          <div key={product.id} className={styles.productCard}>
           
            
            <div className={styles.productInfo}>
              <h3 className={styles.productName}>{product.name}</h3>
              <p className={styles.productSku}>{product.sku}</p>
              <p className={styles.productCategory}>{product.category_name}</p>
              <div className={styles.productFooter}>
                <span className={styles.productPrice}>KES {product.price.toLocaleString()}</span>
                <span className={`styles.stock ${product.stock > 0 ? styles.inStock : styles.outOfStock}`}>
                  {product.stock > 0 ? `${product.stock} in stock` : 'Out of stock'}
                </span>
              </div>
            </div>
            
            <button
              className={styles.addButton}
              onClick={() => onAddToCart(product)}
              disabled={product.stock === 0}
            >
              {product.stock > 0 ? 'Add to Cart' : 'Out of Stock'}
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}