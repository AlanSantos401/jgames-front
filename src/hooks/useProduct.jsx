import { useEffect, useState } from "react";
import { getProducts } from "../services/productService.jsx";

export function useProduct() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadProduct() {
      try {
        const data = await getProducts();
        setProducts(data);
      } catch (error) {
        console.error("Erro ao buscar produtos:", error);
      } finally {
        setLoading(false);
      }
    }

    loadProduct();
  }, []);


  return {
    products,
    loading,
  };
}