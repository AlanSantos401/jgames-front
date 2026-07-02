import api from './api';


export async function getProducts() {
  const response = await api.get('/products');

  console.log('Response:', response);
  console.log('Response.data:', response.data);

  return response.data.products || response.data;
}

export async function getProduct(id) {
  const response = await api.get(`/products/${id}`);

  return response.data;
}

export async function getFeaturedProducts() {
  const response = await api.get('/products');

  const products = response.data.products || response.data || [];

  return products.filter((product) => product.featured);
}