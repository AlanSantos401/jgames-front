import api from './api';

export async function getCategories() {
  const { data } = await api.get('/categories');
  return data;
}

export async function getSubcategories() {
  const { data } = await api.get('/subcategories');
  return data;
}