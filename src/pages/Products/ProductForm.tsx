// src/pages/Products/ProductForm.tsx
import { useState, useEffect } from "react";
import { FiX, FiSave } from "react-icons/fi";
import styles from "./ProductForm.module.css";
import { createProduct, updateProduct } from "../Products/ProductsService";
import type {Product, Category, CreateProductData, UpdateProductData} from "../Products/ProductsService";

interface ProductFormProps {
  product: Product | null;
  categories: Category[];
  onClose: () => void;
}

export default function ProductForm({ product, categories, onClose }: ProductFormProps) {
  const [formData, setFormData] = useState<CreateProductData>({
    name: "",
    description: "",
    sku: "",
    price: 0,
    category_id: undefined,
    is_active: true
  });
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  useEffect(() => {
    if (product) {
      setFormData({
        name: product.name,
        description: product.description || "",
        sku: product.sku || "",
        price: product.price,
        category_id: product.category?.id,
        is_active: product.is_active
      });
    }
  }, [product]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value, type } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? (e.target as HTMLInputElement).checked : 
              type === 'number' ? Number(value) : value
    }));
    
    // Clear error for this field
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: "" }));
    }
  };

  const validate = () => {
    const newErrors: Record<string, string> = {};
    
    if (!formData.name.trim()) {
      newErrors.name = "Product name is required";
    }
    
    if (formData.price <= 0) {
      newErrors.price = "Price must be greater than 0";
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validate()) return;
    
    setLoading(true);
    try {
      if (product) {
        // Create UpdateProductData with the product ID
        const updateData: UpdateProductData = {
          id: product.id,
          ...formData
        };
        await updateProduct(product.id, updateData);
      } else {
        await createProduct(formData);
      }
      onClose();
    } catch (error: any) {
      console.error("Failed to save product:", error);
      if (error.response?.data) {
        const apiErrors: Record<string, string> = {};
        Object.entries(error.response.data).forEach(([key, value]) => {
          apiErrors[key] = Array.isArray(value) ? value.join(", ") : String(value);
        });
        setErrors(apiErrors);
      } else {
        alert("Failed to save product. Please try again.");
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className={styles.modalOverlay}>
      <div className={styles.formContainer}>
        <div className={styles.formHeader}>
          <h2>{product ? "Edit Product" : "Add New Product"}</h2>
          <button className={styles.closeButton} onClick={onClose}>
            <FiX />
          </button>
        </div>

        <form onSubmit={handleSubmit} className={styles.form}>
          <div className={styles.formGroup}>
            <label htmlFor="name">Product Name *</label>
            <input
              type="text"
              id="name"
              name="name"
              value={formData.name}
              onChange={handleChange}
              className={errors.name ? styles.errorInput : ""}
            />
            {errors.name && <div className={styles.error}>{errors.name}</div>}
          </div>

          <div className={styles.formGroup}>
            <label htmlFor="description">Description</label>
            <textarea
              id="description"
              name="description"
              value={formData.description}
              onChange={handleChange}
              rows={3}
            />
          </div>

          <div className={styles.formGroup}>
            <label htmlFor="sku">SKU</label>
            <input
              type="text"
              id="sku"
              name="sku"
              value={formData.sku}
              onChange={handleChange}
            />
          </div>

          <div className={styles.formGroup}>
            <label htmlFor="price">Price (KES) *</label>
            <input
              type="number"
              id="price"
              name="price"
              value={formData.price}
              onChange={handleChange}
              step="0.01"
              min="0"
              className={errors.price ? styles.errorInput : ""}
            />
            {errors.price && <div className={styles.error}>{errors.price}</div>}
          </div>

          <div className={styles.formGroup}>
            <label htmlFor="category_id">Category</label>
            <select
              id="category_id"
              name="category_id"
              value={formData.category_id || ""}
              onChange={handleChange}
            >
              <option value="">Select a category</option>
              {categories.map(category => (
                <option key={category.id} value={category.id}>
                  {category.name}
                </option>
              ))}
            </select>
          </div>

          <div className={styles.formGroup}>
            <label className={styles.checkboxLabel}>
              <input
                type="checkbox"
                name="is_active"
                checked={formData.is_active}
                onChange={handleChange}
              />
              Active
            </label>
          </div>

          <div className={styles.formActions}>
            <button
              type="button"
              onClick={onClose}
              className={styles.cancelButton}
              disabled={loading}
            >
              Cancel
            </button>
            <button
              type="submit"
              className={styles.saveButton}
              disabled={loading}
            >
              {loading ? (
                "Saving..."
              ) : (
                <>
                  <FiSave />
                  {product ? "Update" : "Save"} Product
                </>
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}