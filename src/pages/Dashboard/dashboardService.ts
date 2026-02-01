// src/pages/Dashboard/dashboardService.ts
import api from "../../api/clients";

/**
 * Safely extracts an array of data from a DRF API response.
 * Handles both paginated responses (data.results) and direct array responses (data).
 * @param response The axios response object
 * @returns An array of data, or an empty array if the structure is unexpected
 */
const extractData = (response: any) => {
  // Log the raw response for debugging purposes
  console.log("Raw API Response:", response.data);

  // Check for a standard paginated response first
  if (response.data && Array.isArray(response.data.results)) {
    console.log("Extracted data from paginated response:", response.data.results);
    return response.data.results;
  }
  // Fallback for a direct array response (if pagination is disabled)
  else if (Array.isArray(response.data)) {
    console.log("Extracted data from direct array response:", response.data);
    return response.data;
  }
  
  // If the structure is unexpected, log a warning and return an empty array
  console.warn("Unexpected API response structure. Defaulting to an empty array.", response.data);
  return [];
};

export const fetchOrders = async () => {
  const res = await api.get("/sales/orders/");
  return extractData(res);
};

export const fetchPayments = async () => {
  const res = await api.get("/sales/payments/");
  return extractData(res);
};

export const fetchProducts = async () => {
  const res = await api.get("/products/products/");
  return extractData(res);
};