import { BandageIcon, CreditCard, Headset, Minus, Plus, ShoppingBag, Trash2, TruckIcon } from "lucide-react";
import { Link } from "react-router-dom";
import Footer from "../components/Footer";
import Header from "../components/Header";
import { useCart } from "../context/CartContext";
import { formatCurrency } from "../utils/formatters";

export default function Cart() {
  const {
    cart,
    increase,
    decrease,
    removeFromCart,
    totalItems,
    subtotal,
    total,
  } = useCart();


  if (cart.length === 0) {
    return (
      <div className="bg-slate-100 dark:bg-black flex flex-col justify-center items-center">
        <Header />

        <div className="w-[90%] max-w-7xl mx-auto py-16">

          <div className="bg-white dark:bg-slate-900 rounded-xl shadow-sm border border-primary/40 p-10 md:p-16 flex flex-col items-center">

            <ShoppingBag size={70} className="text-primary mb-6" />

            <h1 className="md:text-3xl font-bold text-slate-700">
              Seu carrinho está vazio
            </h1>

            <p className="text-slate-500 mt-3">
              Adicione produtos para continuar.
            </p>

            <Link
              to="/"
              className="mt-8 bg-primary hover:bg-primary-hover text-white px-8 py-3 rounded-xl font-semibold transition"
            >
              Continuar comprando
            </Link>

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

  return (
    <div className="bg-slate-100 dark:bg-black flex flex-col justify-center items-center">
      <Header />

      <main className="w-[90%] md:max-w-7xl md:mx-auto py-10 mt-4">

        <h1 className="text-3xl font-bold text-slate-900 dark:text-white mb-5 md:mb-8">
          Meu Carrinho
          <span className="text-primary ml-2">
            ({totalItems} {totalItems === 1 ? "item" : "itens"})
          </span>
        </h1>

        <div className="grid lg:grid-cols-3 gap-8">

          <div className="lg:col-span-2 space-y-5">

            {cart.map((item) => (

              <div
                key={item.id}
                className="bg-white dark:bg-slate-900 rounded-xl border border-primary/40 p-5 flex gap-5"
              >

                <div className="md:w-36 h-36 overflow-hidden flex items-center justify-center">

                  <img
                    src={`http://localhost:3001/product-file/${item.variations?.[0]?.images?.[0]?.path}`}
                    alt={item.name}
                    className="max-h-full object-contain"
                  />

                </div>

                <div className="flex-1 flex flex-col">

                  <h2 className="text-xl dark:text-white font-semibold text-slate-800">
                    {item.name}
                  </h2>

                  <div className="mt-2">

                    <p className="text-3xl font-bold text-primary">
                      {formatCurrency(item.variations?.[0]?.offer_price || 0)}
                    </p>

                    <p className="text-slate-400">
                      ou 12x de{" "}
                      {formatCurrency((item.variations?.[0]?.price || 0) / 12)}
                    </p>



                  </div>

                  <div className="mt-auto flex justify-between items-center">

                    <div className="flex items-center border border-primary/40 rounded-lg overflow-hidden mr-20 md:mr-0">

                      <button
                        type="button"
                        onClick={() => decrease(item.id)}
                        className="px-4 py-2  dark:text-slate-400 hover:bg-slate-500/10 cursor-pointer"
                      >
                        <Minus size={18} />
                      </button>

                      <span className="px-5 dark:text-slate-400 font-semibold">
                        {item.quantity}
                      </span>

                      <button
                        type="button"
                        onClick={() => increase(item.id)}
                        className="px-4 py-2  dark:text-slate-400 hover:bg-slate-500/10 cursor-pointer"
                      >
                        <Plus size={18} />
                      </button>

                    </div>

                    <button
                    type="button"
                      onClick={() => removeFromCart(item.id)}
                      className="flex  items-center gap-2 text-red-500 hover:text-red-700 cursor-pointer"
                    >
                      <Trash2 size={18} />
                      <p className="hidden md:flex">Remover</p>
                    </button>

                  </div>

                </div>

              </div>

            ))}

          </div>

          {/* Resumo */}

          <div>

            <div className="bg-white dark:bg-slate-900 rounded-xl  border border-primary/40 p-6 sticky  top-24">

              <h2 className="dark:text-white text-2xl font-bold mb-6">
                Resumo do Pedido
              </h2>

              <div className="space-y-4">

                <div className="flex justify-between">
                  <span className="text-slate-500">
                    Produtos
                  </span>

                  <span className="dark:text-white/90 font-semibold">
                    {formatCurrency(total)}
                  </span>


                </div>

                <div className="flex justify-between">
                  <span className="text-slate-500">
                    Desconto
                  </span>

                  <span className="text-red-500 font-semibold">
                    - {formatCurrency(subtotal - total)}
                  </span>


                </div>

                <div className="flex justify-between">
                  <span className="text-slate-500">
                    Frete
                  </span>

                  <span className="text-primary font-semibold">
                    Grátis
                  </span>
                </div>

                <hr className="text-primary/40" />

                <div className="flex justify-between text-xl">

                  <span className="dark:text-white/90 font-bold">
                    Total
                  </span>

                  <div className="flex flex-col items-end">
                    <span className="font-bold text-primary">
                      {formatCurrency(total)}
                    </span>
                    <span className="dark:text-white font-semibold">
                      12x {formatCurrency(subtotal / 12)}
                    </span>
                  </div>



                </div>

                <button
                type="button"
                  className="w-full mt-6 bg-primary hover:bg-primary-hover transition text-white py-4 rounded-xl cursor-pointer font-bold"
                >
                  Finalizar Compra
                </button>

                <Link
                  to="/"
                  className="block mt-3 text-center border border-primary text-primary py-3 rounded-xl font-semibold hover:bg-primary hover:text-white transition"
                >
                  Continuar Comprando
                </Link>

              </div>

            </div>

          </div>

        </div>

      </main>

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