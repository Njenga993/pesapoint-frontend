// src/pages/Products/InventoryModal.tsx
import { useState } from "react";
import { FiX, FiPackage } from "react-icons/fi";
import styles from "./InventoryModal.module.css";
import { createInventoryTransaction } from "../Products/ProductsService";
import type {Product} from "../Products/ProductsService";

interface InventoryModalProps {
  product: Product;
  onClose: () => void;
}

export default function InventoryModal({ product, onClose }: InventoryModalProps) {
  const [transactionType, setTransactionType] = useState<'in' | 'out'>('in');
  const [quantity, setQuantity] = useState(1);
  const [reason, setReason] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (quantity <= 0) {
      alert("Quantity must be greater than 0");
      return;
    }
    
    if (transactionType === 'out' && quantity > product.stock) {
      alert("Cannot remove more items than current stock");
      return;
    }
    
    if (!reason.trim()) {
      alert("Please provide a reason for this transaction");
      return;
    }
    
    setLoading(true);
    try {
      await createInventoryTransaction({
        product_id: product.id,
        transaction_type: transactionType,
        quantity,
        reason
      });
      onClose();
    } catch (error: any) {
      console.error("Failed to update inventory:", error);
      alert(error.response?.data?.message || "Failed to update inventory. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className={styles.modalOverlay}>
      <div className={styles.modalContainer}>
        <div className={styles.modalHeader}>
          <div className={styles.headerContent}>
            <FiPackage className={styles.headerIcon} />
            <div>
              <h2>Update Inventory</h2>
              <p>{product.name}</p>
              <p>Current Stock: {product.stock}</p>
            </div>
          </div>
          <button className={styles.closeButton} onClick={onClose}>
            <FiX />
          </button>
        </div>

        <form onSubmit={handleSubmit} className={styles.form}>
          <div className={styles.transactionTypeSelector}>
            <label className={styles.radioLabel}>
              <input
                type="radio"
                name="transactionType"
                value="in"
                checked={transactionType === 'in'}
                onChange={() => setTransactionType('in')}
              />
              <span className={styles.radioCustom}></span>
              <div className={styles.radioContent}>
                <div className={styles.radioTitle}>Stock In</div>
                <div className={styles.radioDescription}>Add items to inventory</div>
              </div>
            </label>
            
            <label className={styles.radioLabel}>
              <input
                type="radio"
                name="transactionType"
                value="out"
                checked={transactionType === 'out'}
                onChange={() => setTransactionType('out')}
              />
              <span className={styles.radioCustom}></span>
              <div className={styles.radioContent}>
                <div className={styles.radioTitle}>Stock Out</div>
                <div className={styles.radioDescription}>Remove items from inventory</div>
              </div>
            </label>
          </div>

          <div className={styles.formGroup}>
            <label htmlFor="quantity">Quantity</label>
            <input
              type="number"
              id="quantity"
              value={quantity}
              onChange={(e) => setQuantity(Number(e.target.value))}
              min="1"
              max={transactionType === 'out' ? product.stock : undefined}
              required
            />
          </div>

          <div className={styles.formGroup}>
            <label htmlFor="reason">Reason</label>
            <textarea
              id="reason"
              value={reason}
              onChange={(e) => setReason(e.target.value)}
              placeholder="e.g., New stock arrival, Sale, Damage, etc."
              rows={3}
              required
            />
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
              className={styles.submitButton}
              disabled={loading}
            >
              {loading ? "Processing..." : `Update Inventory (${transactionType === 'in' ? '+' : '-'}${quantity})`}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}