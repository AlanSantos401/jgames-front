import { Flame, Heart, ShoppingCart } from "lucide-react";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext.jsx";
import { formatCurrency } from "../utils/formatters.jsx";

export function ProductCard({
  products = [],
  loading,
  showHeader = true,
  limitItems = true,
  shuffle = true,
  columns = "grid-cols-1 md:grid-cols-3 lg:grid-cols-5",
}) {
  const navigate = useNavigate();
  const [showAll, setShowAll] = useState(false);
  const [visibleItems, setVisibleItems] = useState(5);
  const [displayProducts, setDisplayProducts] = useState([]);
  const { addToCart } = useCart()

  useEffect(() => {
    if (!products.length) {
      setDisplayProducts([]);
      return;
    }

    if (shuffle) {
      setDisplayProducts([...products].sort(() => Math.random() - 0.5));
    } else {
      setDisplayProducts(products);
    }
  }, [products, shuffle]);

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth < 768) setVisibleItems(2);
      else if (window.innerWidth < 1024) setVisibleItems(3);
      else setVisibleItems(5);
    };

    handleResize();
    window.addEventListener("resize", handleResize);

    return () => window.removeEventListener("resize", handleResize);
  }, []);

  if (loading) return <div>Carregando...</div>;
  if (!products.length) return null;

  return (
    <section className="w-[90%]">
      {showHeader && (
        <div className="flex justify-between items-center gap-2 mb-2">
          <div className="flex items-center gap-2">
            <Flame className="text-primary-hover" />
            <p className="md:text-xl font-bold text-slate-900 dark:text-white">
              PRINCIPAIS PRODUTOS
            </p>
          </div>

          <button
            type="button"
            onClick={() => setShowAll(!showAll)}
            className="py-1 px-2 text-primary dark:text-white font-semibold border border-primary rounded-xl cursor-pointer"
          >
            {showAll ? "Ver menos" : "Ver todos"}
          </button>
        </div>
      )}

      <div className={`w-full grid ${columns} gap-6`}>
        {(limitItems
          ? showAll
            ? displayProducts
            : displayProducts.slice(0, visibleItems)
          : displayProducts
        ).map((product) => {
          const firstImage = product.variations?.[0]?.images?.[0];
          const variations = product.variations || [];

          return (
            <button
              type="button"
              key={product.id}
              onClick={() => navigate(`/produto/${product.id}`)}
              className="relative flex flex-col bg-white dark:bg-slate-900 border border-primary/30 rounded-xl cursor-pointer"
            >
              <div className="absolute top-3 right-3">
                <Heart className="text-primary" />
              </div>

              <div className="relative h-72 flex items-center justify-center border-b rounded-b-xl border-primary/30">
                <img
                  src={`http://localhost:3001/product-file/${firstImage?.path}`}
                  alt={product.name}
                  className="max-h-full max-w-full object-contain"
                />

                {variations.length > 1 && (
                  <div className="absolute bottom-2 left-2 flex items-center gap-1 px-2 py-1 rounded-full shadow">
                    {variations.slice(0, 2).map((variation) => (
                      <div
                        key={variation.id}
                        className="w-4 h-4 rounded-full border border-slate-300"
                        style={{
                          backgroundColor:
                            variation.color === "preto"
                              ? "#000"
                              : variation.color === "branco"
                                ? "#fff"
                                : variation.color === "verde"
                                  ? "#4CAF50"
                                  : variation.color === "azul"
                                    ? "#2196F3"
                                    : variation.color === "prata"
                                      ? "#C0C0C0"
                                      : "#FFD700",
                        }}
                      />
                    ))}

                    {variations.length > 2 && (
                      <span className="text-xs font-semibold dark:text-white">
                        +{variations.length - 2}
                      </span>
                    )}
                  </div>
                )}
              </div>

              <div className="flex flex-col items-start text-left px-3 py-2">
                <p className="text-primary">{product.product_type}</p>

                <p className="min-h-[64px] text-slate-900 dark:text-white font-semibold">
                  {product.name}
                </p>

                <div className="mt-auto pt-1">
                  <p className="text-xl text-slate-900 dark:text-white font-bold mt-3">
                    {formatCurrency(product.variations?.[0]?.offer_price || 0)}
                  </p>

                  <p className="text-cyan">
                    12x de{" "}
                    {formatCurrency(
                      (product.variations?.[0]?.price || 0) / 12
                    )}
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation()

                  if (product.variations?.[0]?.stock === 0) return;

                  addToCart(product)
                }}

                className={`absolute bottom-3 right-3 ${product.variations?.[0]?.stock === 0 ? "cursor-not-allowed opacity-30" : "cursor-pointer"
                  }`}
              >
                <ShoppingCart className="text-primary" />
              </button>
            </button>
          );
        })}
      </div>
    </section>
  );
}

export default ProductCard;