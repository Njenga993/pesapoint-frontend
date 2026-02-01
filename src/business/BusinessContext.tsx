import { createContext, useContext, useEffect, useState } from "react";
import type { ReactNode } from "react";
import { fetchMyBusinesses, type Business } from "./businessService";
import { useAuth } from "../auth/AuthContext";

interface BusinessContextType {
  businesses: Business[];
  activeBusiness: Business | null;
  setActiveBusiness: (business: Business) => void;
  loading: boolean;
}

const BusinessContext = createContext<BusinessContextType | undefined>(undefined);

export const BusinessProvider = ({ children }: { children: ReactNode }) => {
  const { isAuthenticated } = useAuth();
  const [businesses, setBusinesses] = useState<Business[]>([]);
  const [activeBusiness, setActiveBusinessState] = useState<Business | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!isAuthenticated) return;

    const load = async () => {
      const data = await fetchMyBusinesses();
      setBusinesses(data);

      const storedId = localStorage.getItem("active_business_id");
      if (storedId) {
        const found = data.find(b => b.id === Number(storedId));
        if (found) setActiveBusinessState(found);
      }

      setLoading(false);
    };

    load();
  }, [isAuthenticated]);

  const setActiveBusiness = (business: Business) => {
    localStorage.setItem("active_business_id", business.id.toString());
    setActiveBusinessState(business);
  };

  return (
    <BusinessContext.Provider
      value={{ businesses, activeBusiness, setActiveBusiness, loading }}
    >
      {children}
    </BusinessContext.Provider>
  );
};

export const useBusiness = () => {
  const ctx = useContext(BusinessContext);
  if (!ctx) {
    throw new Error("useBusiness must be used within BusinessProvider");
  }
  return ctx;
};
