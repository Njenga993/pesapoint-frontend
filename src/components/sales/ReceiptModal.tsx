import React from 'react';
import type { Order } from '../../api/types';
import Button from '../ui/Button';
// This is likely a typo, should be from '../ui/Modal'. Let's assume it's Modal.
import styles from './ReceiptModal.module.css';

// Assuming you have a Modal component in the ui folder.
// If the import is Modal from '../ui/Modal', use that.
// I will use Modal from '../ui/Modal' as it's the correct component.
import UIModal from '../ui/Modal';

interface ReceiptModalProps {
  order: Order;
  onClose: () => void;
}

const ReceiptModal: React.FC<ReceiptModalProps> = ({ order, onClose }) => {
  const handlePrint = () => {
    // A simple print function that opens the browser's print dialog
    const printContent = document.getElementById('receipt-content');
    if (printContent) {
      const printWindow = window.open('', '', 'width=400,height=600');
      // --- FIX: Add a null check for the printWindow ---
      if (printWindow) {
        printWindow.document.write(`
          <html>
            <head>
              <title>Receipt</title>
              <style>
                body { font-family: monospace; padding: 20px; }
                h1, h2 { margin: 0; }
                table { width: 100%; border-collapse: collapse; }
                th, td { border: 1px dashed #000; padding: 8px; text-align: left; }
                .total { border-top: 2px solid #000; font-weight: bold; }
                .footer { margin-top: 20px; font-size: 0.8em; color: #555; }
              </style>
            </head>
            <body>
              ${printContent.innerHTML}
            </body>
          </html>
        `);
        printWindow.document.close();
        printWindow.focus();
        printWindow.print();
        printWindow.close();
      } else {
        // Handle the case where the popup was blocked
        alert('Could not open print window. Please allow popups for this site.');
      }
    }
  };

  return (
    // --- FIX: Use the correctly imported Modal component ---
    <UIModal isOpen={true} onClose={onClose} title="Sale Receipt">
      <div id="receipt-content" className={styles.receiptContent}>
        <div className={styles.header}>
          <h1>SALE RECEIPT</h1>
          <p>Order #{order.id}</p>
          <p>{new Date(order.created_at).toLocaleString()}</p>
        </div>

        <table className={styles.table}>
          <thead>
            <tr>
              <th>Item</th>
              <th>Qty</th>
              <th>Price</th>
              <th>Total</th>
            </tr>
          </thead>
          <tbody>
            {order.items.map((item) => (
              <tr key={item.id}>
                <td>{item.product_name}</td>
                <td>{item.quantity}</td>
                <td>${item.price}</td>
                <td>${(parseFloat(item.price) * item.quantity).toFixed(2)}</td>
              </tr>
            ))}
          </tbody>
          <tfoot>
            <tr className="total">
              <td colSpan={3}>TOTAL</td>
              <td>${order.total_amount}</td>
            </tr>
          </tfoot>
        </table>

        <div className={styles.paymentInfo}>
          <p><strong>Payment Status:</strong> {order.payment_status}</p>
          <p><strong>Amount Paid:</strong> ${order.paid_amount}</p>
        </div>

        <div className={styles.footer}>
          <p>Thank you for your business!</p>
        </div>
      </div>
      <div className={styles.actions}>
        <Button onClick={handlePrint}>Print Receipt</Button>
        <Button variant="secondary" onClick={onClose}>Close</Button>
      </div>
    </UIModal>
  );
};

export default ReceiptModal;