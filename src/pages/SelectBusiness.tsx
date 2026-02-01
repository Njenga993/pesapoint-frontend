import { useNavigate } from "react-router-dom";
import { useBusiness } from "../business/BusinessContext";
import styles from "./SelectBusiness.module.css";

export default function SelectBusiness() {
  const { businesses, setActiveBusiness, loading } = useBusiness();
  const navigate = useNavigate();

  if (loading) {
    return (
      <div className={styles.container}>
        <div className={styles.loadingContainer}>
          <div className={styles.spinner}></div>
          <p>Loading businesses...</p>
        </div>
      </div>
    );
  }

  if (businesses.length === 0) {
    return (
      <div className={styles.container}>
        <div className={styles.emptyState}>
          <div className={styles.emptyIcon}>📊</div>
          <h2>No businesses found</h2>
          <p>Create one in the admin panel to get started.</p>
          <button 
            className={styles.primaryButton}
            onClick={() => navigate("/admin")}
          >
            Go to Admin
          </button>
        </div>
      </div>
    );
  }

  const handleSelect = (id: number) => {
    const business = businesses.find(b => b.id === id);
    if (!business) return;

    setActiveBusiness(business);
    navigate("/dashboard");
  };

  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <h2>Select Business</h2>
        <p>Choose which business you'd like to access</p>
      </div>

      <ul className={styles.list}>
        {businesses.map(business => (
          <li key={business.id} className={styles.card}>
            <div className={styles.businessInfo}>
              <div className={styles.businessName}>
                <strong>{business.name}</strong>
              </div>
              <span className={styles.role}>{business.role}</span>
            </div>

            <button 
              className={styles.enterButton}
              onClick={() => handleSelect(business.id)}
            >
              Enter
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}