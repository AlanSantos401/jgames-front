import { BandageIcon, CreditCard, Headset, ShoppingBag, TruckIcon } from 'lucide-react';
import { useState } from "react";
import { useParams } from "react-router-dom";
import Banners from '../components/Banners';
import Categories from '../components/Categories';
import Footer from '../components/Footer';
import Header from '../components/Header';
import { Loading } from '../components/Loading';
import ProductCard from "../components/ProductCard";
import { useCategoryPage } from "../hooks/useCategoryPage";

export function CategoryPage() {
  const { slug } = useParams();
  const [open, setOpen] = useState(false);

  const { category, products, loading } =
    useCategoryPage(slug);

  const [selectedSub, setSelectedSub] = useState(null);

  if (loading) return <Loading />;

  const subcategories = category?.subcategories || [];

  const filteredProducts = selectedSub
    ? products.filter(
      (p) =>
        Number(p.subcategory?.id) ===
        Number(selectedSub)
    )
    : products;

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
      <div className="flex justify-center w-[90%] pb-6">
        <Banners />
      </div>
      <div className='flex justify-center w-full pb-8'>
        <Categories />
      </div>

      <div className="bg-white  dark:bg-slate-900 w-[90%] max-w-[1600px] p-6 border border-primary/30 rounded-xl">
        <div className='flex justify-between items-center pb-2'>
          <h1 className="text-xl md:text-3xl font-bold mb-6 text-primary">
            {category?.name}
          </h1>

          <button
            type='button'
            className="lg:hidden relative text-primary mb-4 px-4 py-2 border rounded-lg"
            onClick={() => setOpen(true)}
          >
            Categorias
          </button>

          {open && (
            <div className="fixed inset-0 z-50 bg-black/50 lg:hidden">
              <div className="w-72 h-full bg-white dark:bg-slate-900 p-4">

                <div className="flex justify-between items-center mb-4">
                  <h2 className="text-xl font-bold dark:text-white">
                    Categorias
                  </h2>

                  <button type='button'
                    onClick={() => setOpen(false)}
                    className="text-2xl text-white"
                  >
                    ✕
                  </button>
                </div>

                <button
                  type="button"
                  onClick={() => {
                    setSelectedSub(null);
                    setOpen(false);
                  }}
                  className={`block w-full text-left px-3 py-2 mb-2 border rounded ${selectedSub === null
                    ? "bg-primary text-white"
                    : "border-primary"
                    }`}
                >
                  Todas
                </button>

                {subcategories.map((sub) => (
                  <button
                    key={sub.id}
                    type="button"
                    onClick={() => {
                      setSelectedSub(Number(sub.id));
                      setOpen(false);
                    }}
                    className={`block w-full text-left px-3 py-2 mb-2 border rounded ${Number(selectedSub) === Number(sub.id)
                      ? "bg-primary text-white"
                      : "border-primary"
                      }`}
                  >
                    {sub.name}
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>

        <div className="flex gap-6">

          <aside className="hidden lg:block w-72 shrink-0 border-r border-r-primary/20 pr-4">
            <button
              type="button"
              onClick={() => setSelectedSub(null)}
              className={`block w-full text-left px-3 py-2 mb-2 border rounded cursor-pointer transition ${selectedSub === null
                ? "bg-primary text-white dark:text-black border-black dark:border-white"
                : "border-primary  hover:bg-gray-100 dark:hover:bg-slate-800"
                }`}
            >
              Todas
            </button>

            {subcategories.map((sub) => (
              <button
                type="button"
                key={sub.id}
                onClick={() =>
                  setSelectedSub(Number(sub.id))
                }
                className={`block w-full text-left px-3 py-2 mb-2 border rounded cursor-pointer transition ${Number(selectedSub) === Number(sub.id)
                  ? "bg-primary text-white dark:text-black border-black dark:border-white"
                  : "border-primary hover:bg-gray-100 dark:hover:bg-slate-800"
                  }`}
              >
                {sub.name}
              </button>
            ))}
          </aside>

          <main className="flex-1 min-w-0">
            <div className="min-h-[800px]">
              {filteredProducts.length === 0 ? (
                <div className="flex items-center justify-center h-[600px]">
                  <p className="md:text-2xl font-semibold text-slate-500 dark:text-slate-400">
                    Nenhum produto disponível.
                  </p>
                </div>
              ) : (
                <ProductCard
                  products={filteredProducts}
                  loading={loading}
                  showHeader={false}
                  limitItems={false}
                  shuffle={false}
                  columns="grid-cols-1 md:grid-cols-2 lg:grid-cols-3"
                />
              )}
            </div>
          </main>
        </div>
      </div>

      <section className="
  w-[90%]
  grid
  grid-cols-1
  md:grid-cols-2
  place-items-start
  lg:flex
  justify-center
  items-center
  mt-6
  gap-12
  px-8
  lg:0
  py-8
  bg-white
  dark:bg-slate-900
  border
  border-primary/30
  rounded-xl
">
        <div className='flex items-center gap-2'>
          <TruckIcon className='text-primary w-8 h-8' />
          <div>
            <p className='text-primary font-bold'>FRETE GRÁTIS</p>
            <p className='dark:text-white/70'>Para todo Brasil</p>
          </div>
        </div>
        <div className='flex items-center gap-2'>
          <CreditCard className='text-primary w-8 h-8' />
          <div>
            <p className='text-primary font-bold'>ATÉ 12X SEM JUROS</p>
            <p className='dark:text-white/70'>No cartão de crédito</p>
          </div>
        </div>
        <div className='flex items-center gap-2 '>
          <BandageIcon className='text-primary w-8 h-8' />
          <div>
            <p className='text-primary font-bold'>5% DE DESCONTO NO PIX</p>
            <p className='dark:text-white/70'>Pagamento à vista</p>
          </div>
        </div>
        <div className='flex items-center gap-2 '>
          <ShoppingBag className='text-primary w-8 h-8' />
          <div>
            <p className='text-primary font-bold'>COMPRA SEGURA</p>
            <p className='dark:text-white/70'>Seus dados protegidos</p>
          </div>
        </div>
        <div className='flex items-center gap-2'>
          <Headset className='text-primary w-8 h-8' />
          <div>
            <p className='text-primary font-bold'>ATENDIMENTO ESPECIALIZADO</p>
            <p className='dark:text-white/70'>Suporte dedicado</p>
          </div>
        </div>
      </section>
      <Footer />

    </div>
  );
}


export default CategoryPage;





