import api from "../api/clients";

export interface Business {
  id: number;
  name: string;
  role: "owner" | "manager" | "cashier";
}

export const fetchMyBusinesses = async (): Promise<Business[]> => {
  const response = await api.get("/businesses/businesses/my-businesses/");
  return response.data;
};
