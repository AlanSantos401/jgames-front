import { useEffect, useState } from "react";
import { getProducts } from "../services/productService";
import { useSearch } from "../context/SearchContext";

export function useProduct() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  const { search } = useSearch();

  useEffect(() => {
  async function loadProduct() {
    try {
      setLoading(true);

      console.log("🚀 Chamando API com search:", search);

      const data = await getProducts(search);

      console.log("📦 Produtos recebidos:", data);

      setProducts(data);
    } catch (error) {
      console.error("❌ Erro ao buscar produtos:", error);
    } finally {
      setLoading(false);
    }
  }

  loadProduct();
}, [search]);

  return {
    products,
    loading,
  };
}