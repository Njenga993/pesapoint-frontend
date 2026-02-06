// src/pages/Dashboard/Dashboard.tsx (Restore this original version)

import { useEffect, useState } from "react";
import {
  fetchOrders,
  fetchPayments,
  fetchProducts,
} from "./dashboardService";

import styles from "./Dashboard.module.css";

export default function Dashboard() {
  const [orders, setOrders] = useState<any[]>([]);
  const [payments, setPayments] = useState<any[]>([]);
  const [products, setProducts] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const loadDashboard = async () => {
      try {
        setError(null);
        const [ordersData, paymentsData, productsData] =
          await Promise.all([
            fetchOrders(),
            fetchPayments(),
            fetchProducts(),
          ]);

        setOrders(ordersData);
        setPayments(paymentsData);
        setProducts(productsData);
      } catch (err: any) {
        console.error("Failed to load dashboard data:", err);
        setError(err.message || "Failed to load dashboard data. Please try again.");
      } finally {
        setLoading(false);
      }
    };

    loadDashboard();
  }, []);

  if (loading) {
    return <div className={styles.loading}>Loading dashboard...</div>;
  }

  if (error) {
    return <div className={styles.error} style={{ color: 'red', border: '1px solid red', padding: '10px' }}>{error}</div>;
  }

  const totalSales = payments.reduce((sum, payment) => {
    const amount = payment.paid_amount || payment.amount || payment.total_amount || 0;
    const numericAmount = typeof amount === 'string' ? parseFloat(amount) : Number(amount);
    
    if (isNaN(numericAmount)) {
      console.warn("Invalid payment amount found, skipping:", payment);
      return sum;
    }
    
    return sum + numericAmount;
  }, 0);

  return (
    <div className={styles.container}>
      <h1>Dashboard</h1>

      <div className={styles.cards}>
        <div className={`${styles.card} ${styles.salesCard}`}>
          <h3>Total Sales</h3>
          <p>KES {totalSales.toLocaleString()}</p>
        </div>

        <div className={`${styles.card} ${styles.ordersCard}`}>
          <h3>Total Orders</h3>
          <p>{orders.length}</p>
        </div>

        <div className={`${styles.card} ${styles.productsCard}`}>
          <h3>Products</h3>
          <p>{products.length}</p>
        </div>
      </div>

      <div className={styles.section}>
        <h2>Recent Orders</h2>
        {orders.length > 0 ? (
          <ul>
            {orders.slice(0, 5).map((order) => (
              <li key={order.id}>
                <span>Order #{order.id}</span>
                <span>KES {order.total_amount?.toLocaleString() || 'N/A'}</span>
              </li>
            ))}
          </ul>
        ) : (
          <div className={styles.emptyState}>No recent orders found.</div>
        )}
      </div>
    </div>
  );
}