import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";

import mascote from "../assets/mascote.png";
import Footer from "../components/Footer";
import Header from "../components/Header";
import { Loading } from "../components/Loading";
import ProductCard from "../components/ProductCard";

import api from "../services/api";

export default function Search() {
  const [params] = useSearchParams();

  const query = params.get("q");

  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadProducts() {
      try {
        setLoading(true);

        const { data } = await api.get(`/products/search?q=${query}`);
        setProducts(data);
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    }

    if (query) {
      loadProducts();
    }
  }, [query]);

  if (loading) return <Loading />;

  return (
    <div className="
      flex
      flex-col
      items-center
      w-full
      min-h-screen
      bg-slate-100
      dark:bg-black
      transition-colors
      duration-300
    ">
      <Header />

      <div className="w-[90%] px-4 py-8">

        <h1 className="text-2xl md:text-3xl font-semibold mb-6 dark:text-white">
          Resultados para "{query}"
        </h1>

        {products.length === 0 ? (
          <div className="flex items-center justify-center h-[400px] md:h-[600px] gap-2">
            <p className="text-2xl dark:text-white">Nenhum produto encontrado.</p>
            <img
              src={mascote}
              alt="Mascote da JGames realizando manutenção no servidor"
              className="h-50"
            />
          </div>
        ) : (
          <ProductCard
            products={products}
            loading={loading}
            showHeader={false}
            limitItems={false}
            shuffle={false}
            columns="grid-cols-1 md:grid-cols-2 lg:grid-cols-4"
          />
        )}

      </div>

      <Footer />
    </div>
  );
}