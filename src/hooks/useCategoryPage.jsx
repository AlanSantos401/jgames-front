import { useEffect, useState } from "react";
import api from "../services/api";

export function useCategoryPage(slug) {
  const [category, setCategory] = useState(null);
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function load() {
      try {
        setLoading(true);

        // Buscar categoria + subcategorias
        const { data: categoryData } = await api.get(`/categories/${slug}`);


        setCategory(categoryData.category);

        // Buscar produtos da categoria
        const { data: productsData } = await api.get(
          `/categories/${slug}/products`
        );

        setProducts(productsData.products || []);

      } catch (err) {
        console.error("❌ ERRO:", err.response?.data || err.message);
      } finally {
        setLoading(false);
      }
    }

    if (slug) {
      load();
    }
  }, [slug]);

  return {
    category,
    subcategories: category?.subcategories || [],
    products,
    loading,
  };
}