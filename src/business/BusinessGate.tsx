import { useEffect } from "react";
import { Navigate, useLocation } from "react-router-dom";
import { useBusiness } from "./BusinessContext";
import type {JSX} from "react"

interface Props {
  children: JSX.Element;
}

export default function BusinessGate({ children }: Props) {
  const {
    businesses,
    activeBusiness,
    setActiveBusiness,
    loading,
  } = useBusiness();

  const location = useLocation();

  /**
   * Auto-select business if user has exactly one
   */
  useEffect(() => {
    if (
      !loading &&
      businesses.length === 1 &&
      !activeBusiness
    ) {
      const onlyBusiness = businesses[0];

      setActiveBusiness(onlyBusiness);
      localStorage.setItem(
        "active_business_id",
        String(onlyBusiness.id)
      );
    }
  }, [loading, businesses, activeBusiness, setActiveBusiness]);

  /**
   * While fetching businesses
   */
  if (loading) {
    return null; // or spinner
  }

  /**
   * Multiple businesses but none selected → force select
   */
  if (businesses.length > 1 && !activeBusiness) {
    if (location.pathname !== "/select-business") {
      return <Navigate to="/select-business" replace />;
    }
  }

  /**
   * Zero businesses (edge case)
   */
  if (businesses.length === 0) {
    return <Navigate to="/login" replace />;
  }

  /**
   * Business resolved → allow access
   */
  return children;
}
