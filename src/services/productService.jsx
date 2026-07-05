import api from './api';


export async function getProducts(search = "") {
  console.log("🌐 Request API search:", search);

  const response = await api.get("/products", {
    params: search ? { search } : {},
  });

  console.log("📡 Response API:", response.data);

  return response.data;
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