import { useEffect, useState } from "react";
import { getCategories } from "../services/categorySevice";

export function useCategory() {
  const [category, setCategory] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadCategory() {
      try {
        const data = await getCategories();

        setCategory(data);
      } catch (error) {
        console.error("Erro ao buscar categorias:", error);
      } finally {
        setLoading(false);
      }
    }

    loadCategory();
  }, []);

  return {
    category,
    loading,
  };
}