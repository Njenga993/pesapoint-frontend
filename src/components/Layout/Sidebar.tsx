// src/components/layout/Sidebar.tsx
import { NavLink } from "react-router-dom";
import { 
  FiHome, 
  FiShoppingCart, 
  FiPackage, 
  FiUsers, 
  FiBarChart2, 
  FiSettings, 
  FiHelpCircle,
  FiDollarSign,
  FiTag,
  FiTrendingUp,
  FiCreditCard
} from "react-icons/fi";
import styles from "./sidebar.module.css";

export default function Sidebar() {
  return (
    <aside className={styles.sidebar}>
      <div className={styles.logoContainer}>
        <div className={styles.logo}>
          <FiDollarSign className={styles.logoIcon} />
          <span>POS Pro</span>
        </div>
        <div className={styles.version}>v2.1.0</div>
      </div>

      <nav className={styles.nav}>
        <NavLink to="/dashboard" className={({ isActive }) => 
          `${styles.link} ${isActive ? styles.active : ''}`
        }>
          <FiHome className={styles.icon} />
          <span>Dashboard</span>
        </NavLink>
        
        <NavLink to="/sales" className={({ isActive }) => 
          `${styles.link} ${isActive ? styles.active : ''}`
        }>
          <FiShoppingCart className={styles.icon} />
          <span>Sales</span>
        </NavLink>
        
        <NavLink to="/payments" className={({ isActive }) => 
          `${styles.link} ${isActive ? styles.active : ''}`
        }>
          <FiCreditCard className={styles.icon} />
          <span>Payments</span>
        </NavLink>
        
        <NavLink to="/products" className={({ isActive }) => 
          `${styles.link} ${isActive ? styles.active : ''}`
        }>
          <FiPackage className={styles.icon} />
          <span>Products</span>
        </NavLink>
        
        <NavLink to="/customers" className={({ isActive }) => 
          `${styles.link} ${isActive ? styles.active : ''}`
        }>
          <FiUsers className={styles.icon} />
          <span>Customers</span>
        </NavLink>
        
        <NavLink to="/promotions" className={({ isActive }) => 
          `${styles.link} ${isActive ? styles.active : ''}`
        }>
          <FiTag className={styles.icon} />
          <span>Promotions</span>
        </NavLink>
        
        <NavLink to="/analytics" className={({ isActive }) => 
          `${styles.link} ${isActive ? styles.active : ''}`
        }>
          <FiTrendingUp className={styles.icon} />
          <span>Analytics</span>
        </NavLink>
        
        <div className={styles.divider}></div>
        
        <NavLink to="/reports" className={({ isActive }) => 
          `${styles.link} ${isActive ? styles.active : ''}`
        }>
          <FiBarChart2 className={styles.icon} />
          <span>Reports</span>
        </NavLink>
        
        <NavLink to="/settings" className={({ isActive }) => 
          `${styles.link} ${isActive ? styles.active : ''}`
        }>
          <FiSettings className={styles.icon} />
          <span>Settings</span>
        </NavLink>
        
        <NavLink to="/help" className={({ isActive }) => 
          `${styles.link} ${isActive ? styles.active : ''}`
        }>
          <FiHelpCircle className={styles.icon} />
          <span>Help & Support</span>
        </NavLink>
      </nav>
      
      <div className={styles.sidebarFooter}>
        <div className={styles.helpSection}>
          <p>Need assistance?</p>
          <a href="#" className={styles.helpLink}>Contact Support</a>
        </div>
        <div className={styles.copyright}>
          &copy; 2024 POS Pro. All rights reserved.
        </div>
      </div>
    </aside>
  );
}