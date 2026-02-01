import { useEffect, useState } from "react";
import { fetchMyBusinesses } from "./businessService";
import type {Business} from "./businessService";
import styles from "../styles/business.module.css";

export default function BusinessSwitcher() {
  const [businesses, setBusinesses] = useState<Business[]>([]);

  useEffect(() => {
    fetchMyBusinesses().then(setBusinesses);
  }, []);

  const switchBusiness = (id: number) => {
    localStorage.setItem("business_id", id.toString());
    window.location.reload();
  };

  return (
    <div className={styles.switcher}>
      {businesses.map((b) => (
        <button key={b.id} onClick={() => switchBusiness(b.id)}>
          {b.name} ({b.role})
        </button>
      ))}
    </div>
  );
}
