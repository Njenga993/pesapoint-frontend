// src/components/layout/Topbar.tsx
import { useAuth } from "../../auth/AuthContext";
import { FiSearch, FiBell, FiUser, FiLogOut, FiMenu, FiChevronDown, FiSettings } from "react-icons/fi";
import { useState, useRef, useEffect } from "react";
import styles from "./topbar.module.css";

export default function Topbar() {
  const { user, logout } = useAuth();
  const [userMenuOpen, setUserMenuOpen] = useState(false);
  const userMenuRef = useRef<HTMLDivElement>(null);
  
  const toggleSidebar = () => {
    const sidebar = document.querySelector('.sidebar');
    const app = document.querySelector('.app');
    
    if (sidebar) {
      sidebar.classList.toggle('open');
    }
    
    if (app) {
      app.classList.toggle('sidebar-open');
    }
  };

  const toggleUserMenu = () => {
    setUserMenuOpen(!userMenuOpen);
  };

  // Close user menu when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (userMenuRef.current && !userMenuRef.current.contains(event.target as Node)) {
        setUserMenuOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  return (
    <header className={styles.topbar}>
      <div className={styles.leftSection}>
        <button className={styles.menuToggle} onClick={toggleSidebar}>
          <FiMenu />
        </button>
        
        <div className={styles.searchContainer}>
          <FiSearch className={styles.searchIcon} />
          <input 
            type="text" 
            placeholder="Search products, customers, or orders..." 
            className={styles.searchInput}
          />
        </div>
      </div>

      <div className={styles.rightSection}>
        <button className={styles.notificationButton}>
          <FiBell />
          <span className={styles.notificationBadge}>3</span>
        </button>
        
        <div className={styles.userMenu} ref={userMenuRef}>
          <button className={styles.userButton} onClick={toggleUserMenu}>
            <div className={styles.userAvatar}>
              <FiUser />
            </div>
            <div className={styles.userInfo}>
              <div className={styles.userName}>{user?.username || 'Admin User'}</div>
              <div className={styles.userRole}>{user?.username || 'Manager'}</div>
            </div>
            <FiChevronDown className={`${styles.dropdownIcon} ${userMenuOpen ? styles.open : ''}`} />
          </button>
          
          {userMenuOpen && (
            <div className={styles.dropdownMenu}>
              <a href="#" className={styles.dropdownItem}>
                <FiUser className={styles.dropdownItemIcon} />
                Profile
              </a>
              <a href="#" className={styles.dropdownItem}>
                <FiSettings className={styles.dropdownItemIcon} />
                Settings
              </a>
              <div className={styles.dropdownDivider}></div>
              <button className={styles.dropdownItem} onClick={logout}>
                <FiLogOut className={styles.dropdownItemIcon} />
                Logout
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}