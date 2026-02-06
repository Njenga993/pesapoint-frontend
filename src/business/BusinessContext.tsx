import { createContext, useContext, useState, useEffect, type ReactNode } from "react";
import { useQuery } from "@tanstack/react-query";
import api from "../api/clients";

// --- Types ---
export interface Business {
  id: number;
  name: string;
  role: string;
}

interface BusinessContextType {
  businesses: Business[];
  activeBusiness: Business | null;
  setActiveBusiness: (business: Business) => void;
  loading: boolean;
  error: unknown | null;
  isError: boolean;
}

const BusinessContext = createContext<BusinessContextType | undefined>(undefined);

// --- API Service ---
// --- FIX: Use the correct list endpoint ---
const fetchMyBusinesses = async (): Promise<Business[]> => {
  // We call the main list endpoint, which will be filtered by the backend
  // to only show businesses for the authenticated user.
  const response = await api.get<{ results: Business[] }>('businesses/businesses/');
  return response.data.results;
};

// --- Provider ---
export const BusinessProvider = ({ children }: { children: ReactNode }) => {
  const [activeBusiness, setActiveBusinessState] = useState<Business | null>(() => {
    const storedId = localStorage.getItem('active_business_id');
    const storedName = localStorage.getItem('active_business_name');
    const storedRole = localStorage.getItem('active_business_role');
    if (storedId && storedName) {
      return { id: Number(storedId), name: storedName, role: storedRole || '' };
    }
    return null;
  });

  const { data: businesses = [], isLoading, error, isError } = useQuery({
    queryKey: ['my-businesses'],
    queryFn: fetchMyBusinesses,
    enabled: !!localStorage.getItem('access_token'),
    staleTime: 5 * 60 * 1000,
  });

  useEffect(() => {
    if (isError) {
      console.error("Failed to fetch businesses:", error);
    }
  }, [isError, error]);

  const setActiveBusiness = (business: Business) => {
    setActiveBusinessState(business);
    localStorage.setItem('active_business_id', business.id.toString());
    localStorage.setItem('active_business_name', business.name);
    localStorage.setItem('active_business_role', business.role);
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div>Loading application...</div>
      </div>
    );
  }

  if (isError) {
    const errorMessage = error instanceof Error ? error.message : String(error);
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-red-500 bg-red-100 p-4 rounded-lg max-w-md text-center">
          <p className="font-bold">Error Loading Data</p>
          <p>Could not load your business data. Please try logging out and logging back in.</p>
          <p className="text-xs mt-2 break-words">Details: {errorMessage}</p>
        </div>
      </div>
    );
  }

  return (
    <BusinessContext.Provider value={{ businesses, activeBusiness, setActiveBusiness, loading: isLoading, error:isError ? error : null, isError }}>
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