import axios from 'axios';
import { Product, ProductResponse } from '@/types';

const api = axios.create({ baseURL: 'https://dummyjson.com' });

export const getProductsByCategory = async (category: string): Promise<Product[]> => {
  try {
    const response = await api.get<ProductResponse>(`/products/category/${category}`);
    return response.data.products;
  } catch (error) {
    console.error('Erro API:', error);
    return [];
  }
};

export const getProductById = async (id: string): Promise<Product> => {
  const response = await api.get<Product>(`/products/${id}`);
  return response.data;
};