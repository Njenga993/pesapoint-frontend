// src/pages/Sales/ReceiptModal.tsx
import { FiX, FiDownload, FiPrinter } from "react-icons/fi";
import styles from "./ReceiptModal.module.css";

interface CartItem {
  id: number;
  name: string;
  price: number;
  quantity: number;
  subtotal: number;
}

interface Receipt {
  id: number;
  items: CartItem[];
  subtotal: number;
  tax: number;
  total: number;
  payment_method: string;
  created_at: string;
}

interface ReceiptModalProps {
  receipt: Receipt;
  onClose: () => void;
}

export default function ReceiptModal({ receipt, onClose }: ReceiptModalProps) {
  const handlePrint = () => {
    window.print();
  };

  const handleDownload = () => {
    const receiptContent = generateReceiptText();
    const blob = new Blob([receiptContent], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `receipt-${receipt.id}.txt`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const generateReceiptText = () => {
    const date = new Date(receipt.created_at).toLocaleString();
    let text = `=================================\n`;
    text += `           POS PRO RECEIPT\n`;
    text += `=================================\n\n`;
    text += `Receipt #: ${receipt.id}\n`;
    text += `Date: ${date}\n`;
    text += `Payment: ${receipt.payment_method.toUpperCase()}\n\n`;
    text += `---------------------------------\n`;
    text += `ITEMS\n`;
    text += `---------------------------------\n`;
    
    receipt.items.forEach(item => {
      text += `${item.name}\n`;
      text += `  ${item.quantity} x KES ${item.price.toLocaleString()} = KES ${item.subtotal.toLocaleString()}\n`;
    });
    
    text += `---------------------------------\n`;
    text += `Subtotal: KES ${receipt.subtotal.toLocaleString()}\n`;
    text += `Tax (16%): KES ${receipt.tax.toLocaleString()}\n`;
    text += `TOTAL: KES ${receipt.total.toLocaleString()}\n`;
    text += `=================================\n`;
    text += `      Thank you for shopping!\n`;
    text += `=================================\n`;
    
    return text;
  };

  return (
    <div className={styles.modalOverlay}>
      <div className={styles.receiptModal}>
        <div className={styles.receiptHeader}>
          <h2>Receipt</h2>
          <div className={styles.headerActions}>
            <button className={styles.actionButton} onClick={handleDownload}>
              <FiDownload />
            </button>
            <button className={styles.actionButton} onClick={handlePrint}>
              <FiPrinter />
            </button>
            <button className={styles.closeButton} onClick={onClose}>
              <FiX />
            </button>
          </div>
        </div>

        <div className={styles.receiptContent} id="receipt-content">
          <div className={styles.receiptHeaderInfo}>
            <div className={styles.companyInfo}>
              <h1>POS PRO</h1>
              <p>Your Business Name</p>
              <p>123 Business Street, City</p>
              <p>Tel: +254 700 000000</p>
            </div>
          </div>

          <div className={styles.receiptDetails}>
            <div className={styles.receiptInfo}>
              <p><strong>Receipt #:</strong> {receipt.id}</p>
              <p><strong>Date:</strong> {new Date(receipt.created_at).toLocaleString()}</p>
              <p><strong>Payment Method:</strong> {receipt.payment_method.toUpperCase()}</p>
            </div>
          </div>

          <div className={styles.itemsTable}>
            <table>
              <thead>
                <tr>
                  <th>Item</th>
                  <th>Qty</th>
                  <th>Price</th>
                  <th>Total</th>
                </tr>
              </thead>
              <tbody>
                {receipt.items.map(item => (
                  <tr key={item.id}>
                    <td>{item.name}</td>
                    <td>{item.quantity}</td>
                    <td>KES {item.price.toLocaleString()}</td>
                    <td>KES {item.subtotal.toLocaleString()}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className={styles.totalsSection}>
            <div className={styles.totalRow}>
              <span>Subtotal:</span>
              <span>KES {receipt.subtotal.toLocaleString()}</span>
            </div>
            <div className={styles.totalRow}>
              <span>Tax (16%):</span>
              <span>KES {receipt.tax.toLocaleString()}</span>
            </div>
            <div className={`${styles.totalRow} ${styles.grandTotal}`}>
              <span>TOTAL:</span>
              <span>KES {receipt.total.toLocaleString()}</span>
            </div>
          </div>

          <div className={styles.receiptFooter}>
            <p>Thank you for your purchase!</p>
            <p>Please come again</p>
          </div>
        </div>

        <div className={styles.modalActions}>
          <button className={styles.newSaleButton} onClick={onClose}>
            New Sale
          </button>
        </div>
      </div>
    </div>
  );
}