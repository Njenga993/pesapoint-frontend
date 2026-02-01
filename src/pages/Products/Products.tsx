// src/pages/Products/Products.tsx
import { useState, useEffect } from "react";
import { FiPlus, FiSearch, FiEdit, FiTrash2, FiPackage } from "react-icons/fi";
import ProductForm from "./ProductForm";
import InventoryModal from "./InventoryModal";
import styles from "./Products.module.css";
import { fetchProducts, fetchCategories, deleteProduct } from "../Products/ProductsService";
import type {Product, Category} from "../Products/ProductsService";

export default function Products() {
  const [products, setProducts] = useState<Product[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);
  const [showProductForm, setShowProductForm] = useState(false);
  const [showInventoryModal, setShowInventoryModal] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<number | null>(null);
  const [showActiveOnly, setShowActiveOnly] = useState(true);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(0);

  useEffect(() => {
    loadProducts();
    loadCategories();
  }, [searchTerm, selectedCategory, showActiveOnly, currentPage]);

  const loadProducts = async () => {
    try {
      setLoading(true);
      const params: any = {
        page: currentPage,
        is_active: showActiveOnly
      };
      
      if (searchTerm) params.search = searchTerm;
      if (selectedCategory) params.category_id = selectedCategory;
      
      const response = await fetchProducts(params);
      setProducts(response.results);
      setTotalPages(Math.ceil(response.count / 10)); // Assuming 10 items per page
    } catch (error) {
      console.error("Failed to load products:", error);
    } finally {
      setLoading(false);
    }
  };

  const loadCategories = async () => {
    try {
      const categoriesData = await fetchCategories();
      setCategories(categoriesData);
    } catch (error) {
      console.error("Failed to load categories:", error);
    }
  };

  const handleAddProduct = () => {
    setSelectedProduct(null);
    setShowProductForm(true);
  };

  const handleEditProduct = (product: Product) => {
    setSelectedProduct(product);
    setShowProductForm(true);
  };

  const handleDeleteProduct = async (id: number) => {
    if (window.confirm("Are you sure you want to delete this product?")) {
      try {
        await deleteProduct(id);
        loadProducts();
      } catch (error) {
        console.error("Failed to delete product:", error);
        alert("Failed to delete product. Please try again.");
      }
    }
  };

  const handleInventoryUpdate = (product: Product) => {
    setSelectedProduct(product);
    setShowInventoryModal(true);
  };

  const handleProductFormClose = () => {
    setShowProductForm(false);
    setSelectedProduct(null);
    loadProducts();
  };

  const handleInventoryModalClose = () => {
    setShowInventoryModal(false);
    setSelectedProduct(null);
    loadProducts();
  };

  return (
    <div className={styles.productsContainer}>
      <div className={styles.header}>
        <h1>Products</h1>
        <button className={styles.addButton} onClick={handleAddProduct}>
          <FiPlus />
          Add Product
        </button>
      </div>

      <div className={styles.filters}>
        <div className={styles.searchContainer}>
          <FiSearch className={styles.searchIcon} />
          <input
            type="text"
            placeholder="Search products..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className={styles.searchInput}
          />
        </div>
        
        <div className={styles.filterControls}>
          <select
            value={selectedCategory || ""}
            onChange={(e) => setSelectedCategory(e.target.value ? Number(e.target.value) : null)}
            className={styles.categoryFilter}
          >
            <option value="">All Categories</option>
            {categories.map(category => (
              <option key={category.id} value={category.id}>
                {category.name}
              </option>
            ))}
          </select>
          
          <label className={styles.checkboxLabel}>
            <input
              type="checkbox"
              checked={showActiveOnly}
              onChange={(e) => setShowActiveOnly(e.target.checked)}
            />
            Active only
          </label>
        </div>
      </div>

      {loading ? (
        <div className={styles.loading}>Loading products...</div>
      ) : (
        <>
          <div className={styles.productsGrid}>
            {products.map(product => (
              <div key={product.id} className={styles.productCard}>
                <div className={styles.productImage}>
                  <FiPackage />
                </div>
                
                <div className={styles.productInfo}>
                  <h3 className={styles.productName}>{product.name}</h3>
                  <p className={styles.productSku}>{product.sku}</p>
                  <p className={styles.productCategory}>{product.category?.name}</p>
                  <div className={styles.productPrice}>
                    KES {product.price.toLocaleString()}
                  </div>
                  <div className={styles.productStock}>
                    Stock: {product.stock}
                  </div>
                  <div className={`${styles.productStatus} ${product.is_active ? styles.active : styles.inactive}`}>
                    {product.is_active ? 'Active' : 'Inactive'}
                  </div>
                </div>
                
                <div className={styles.productActions}>
                  <button
                    className={styles.actionButton}
                    onClick={() => handleInventoryUpdate(product)}
                    title="Update Inventory"
                  >
                    <FiPackage />
                  </button>
                  <button
                    className={styles.actionButton}
                    onClick={() => handleEditProduct(product)}
                    title="Edit Product"
                  >
                    <FiEdit />
                  </button>
                  <button
                    className={`${styles.actionButton} ${styles.deleteButton}`}
                    onClick={() => handleDeleteProduct(product.id)}
                    title="Delete Product"
                  >
                    <FiTrash2 />
                  </button>
                </div>
              </div>
            ))}
          </div>
          
          {totalPages > 1 && (
            <div className={styles.pagination}>
              <button
                disabled={currentPage === 1}
                onClick={() => setCurrentPage(currentPage - 1)}
                className={styles.pageButton}
              >
                Previous
              </button>
              <span className={styles.pageInfo}>
                Page {currentPage} of {totalPages}
              </span>
              <button
                disabled={currentPage === totalPages}
                onClick={() => setCurrentPage(currentPage + 1)}
                className={styles.pageButton}
              >
                Next
              </button>
            </div>
          )}
        </>
      )}

      {showProductForm && (
        <ProductForm
          product={selectedProduct}
          categories={categories}
          onClose={handleProductFormClose}
        />
      )}

      {showInventoryModal && selectedProduct && (
        <InventoryModal
          product={selectedProduct}
          onClose={handleInventoryModalClose}
        />
      )}
    </div>
  );
}