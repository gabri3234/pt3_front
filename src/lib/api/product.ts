import { Product, ProductsResponse } from "@/types/product";
import { api } from "./axios";

export const getAllProducts = async () => {
  const response = await api.get<ProductsResponse>("/products");
  return response.data.products;
};

export const getProductById = async (id: string) => {
  const response = await api.get<Product>(`/products/${id}`);
  return response.data;
};