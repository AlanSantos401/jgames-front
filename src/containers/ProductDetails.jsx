import { BandageIcon, CreditCard, Headset, Shield, ShoppingCart, TruckIcon, Zap } from 'lucide-react';
import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import Footer from '../components/Footer';
import Header from "../components/Header";
import { Loading } from '../components/Loading';
import { useProduct } from "../hooks/useProduct";
import { formatCurrency } from "../utils/formatters";
import { useCart } from '../context/CartContext';

export default function ProductDetails() {
  const { id } = useParams()
  const { products, loading } = useProduct()
  const [selectedImage, setSelectedImage] = useState(null)
  const [visibleItems, setVisibleItems] = useState(4)
  const [quantity, setQuantity] = useState(1);
  const [selectedVariation, setSelectedVariation] = useState(null);
  const { addToCart } = useCart()

  const product = products.find(
    product => product.id === Number(id)
  )

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth < 768) {
        setVisibleItems(3)
      } else if (window.innerWidth < 1024) {
        setVisibleItems(3)
      } else { setVisibleItems(4) }
    }

    handleResize()
    window.addEventListener("resize", handleResize)

    return () => window.removeEventListener("resize", handleResize)

  })

  useEffect(() => {
    if (product?.variations?.length) {
      setSelectedVariation(product.variations[0]);

      if (product.variations[0].images?.length) {
        setSelectedImage(product.variations[0].images[0]);
      }
    }
  }, [product]);

  const variation = selectedVariation;

  const stock = selectedVariation?.stock ?? 0;

  const discountPercentage = variation?.offer_price
    ? ((variation.price - variation.offer_price) / variation.price) * 100
    : 0;

  const finalPrice = variation?.offer_price || variation?.price || 0;


  if (loading) {
    return <Loading />
  }

  if (!products.length) {
    return null
  }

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
      <section className=" flex flex-col justify-center items-center w-[95%] md:w-[90%] mt-10">
        <div className="flex flex-col lg:flex-row gap-6">

          <div className="w-full flex flex-col p-2 px-4 rounded-xl bg-white dark:bg-slate-900 border border-primary/30">
            <div className="w-full py-3 text-primary">

              <p>
                <a className='p-1 px-2 hover:rounded-xl hover:bg-black/5 dark:hover:bg-white/5' href="/">Voltar ao início</a>
                <span className='text-black dark:text-white'>{" | "}</span>
                {product.subcategory?.category?.name} <span className='text-black dark:text-white'>{" > "}</span>
                {product.subcategory?.name} <span className='text-black dark:text-white'>{" > "}</span>
                {product.name}
              </p>
            </div>
            <div className="w-full flex flex-col md:flex-row gap-4">
              <div className="flex flex-col lg:flex-row gap-4">
                <div className="flex lg:flex-col gap-2">
                  {selectedVariation?.images?.map(image => (
                    <button
                      key={image.id}
                      type="button"
                      onClick={() => setSelectedImage(image)}
                      className={`border-2 rounded cursor-pointer ${selectedImage?.id === image.id
                        ? 'border-primary'
                        : 'border-primary/30'
                        }`}
                    >
                      <img
                        src={`http://localhost:3001/product-file/${image.path}`}
                        alt={product.name}
                        className="min-w-15 h-15 object-cover rounded"
                      />
                    </button>
                  ))}
                </div>

                <div className="h-[350px] md:w-[390px] md:min-h-full  rounded-xl ">
                  <div className=' flex justify-center items-center pt-15'>
                    <img
                      src={`http://localhost:3001/product-file/${selectedImage?.path}`}
                      alt={product.name}
                      className="h-full object-cover rounded-xl"
                    />
                  </div>
                </div>
              </div>

              <div className="flex flex-col px-2 py-3 ">
                <div className="py-2 border-b border-primary/30">
                  <h1 className="text-2xl font-bold mb-4 dark:text-white">
                    {product.name}
                  </h1>

                  <p className="">⭐⭐⭐⭐⭐</p>

                </div>
                <div className="grid grid-cols-4  gap-3 mt-4 mb-6">
                  {product.product_specifications
                    ?.slice(0, visibleItems)
                    .map(spec => (
                      <div
                        key={spec.id}
                        className="flex flex-col"
                      >
                        <span className="text-base text-zinc-400 whitespace-nowrap">
                          {spec.key}
                        </span>

                        <span className="text-base font-semibold dark:text-white">
                          {spec.value}
                        </span>
                      </div>
                    ))}
                </div>

                <div className="mb-4">
                  <p className="font-semibold mb-2 dark:text-white">
                    Cor:
                  </p>

                  <div className="flex gap-2 ">
                    {product.variations?.map((variation) => (
                      <button
                        key={variation.id}
                        type="button"
                        onClick={() => {
                          setSelectedVariation(variation);

                          if (variation.images?.length) {
                            setSelectedImage(variation.images[0]);
                          }
                        }}
                        className={`
          w-6 h-6 rounded-full border-2  cursor-pointer
          ${selectedVariation?.id === variation.id
                            ? "border-primary"
                            : "border-slate-300"}
        `}
                        style={{
                          backgroundColor:
                            variation.color === "preto"
                              ? "#000"
                              : variation.color === "branco"
                                ? "#fff"
                                : variation.color === "verde"
                                  ? "#16a41b"
                                  : variation.color === "azul"
                                    ? "#05589c"
                                    : variation.color === "prata" ? "#C0C0C0" : variation.color === "vermelho" ? "#f30505" : variation.color === "rosa" ? "#f954e3" : "#dd8903"

                        }}
                      />
                    ))}
                  </div>
                </div>

                <div>
                  <h2 className="text-2xl font-bold mb-2 dark:text-white">
                    Destaques do produto
                  </h2>

                  <ul className="space-y-2">
                    {product.product_highlights?.map((hightlight) => (
                      <li key={hightlight.id} className="flex items-center gap-2 font-semibold dark:text-white"><div className="w-6 h-6 rounded-full bg-primary text-white flex items-center justify-center">
                        ✓
                      </div> {hightlight.title}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>


          <div className=" rounded-xl border border-primary/30 bg-white dark:bg-slate-900 p-4 px-6">
            <div className="mb-3">
              {stock === 0 ? (
                <span className="text-xl text-red-500 font-semibold">
                  Sem estoque
                </span>
              ) : (
                <span className="text-xl text-primary font-semibold">
                  Em estoque
                </span>
              )}
            </div>

            <div className="mb-4">
              {variation?.offer_price && (
                <div className="flex gap-4 mb-3">
                  <p className="text-sm text-white bg-red-500 rounded-lg px-2 py-1">
                    {discountPercentage.toFixed(0)}% OFF
                  </p>

                  <p className="text-xl text-zinc-500 line-through">
                    {formatCurrency(variation.price)}
                  </p>
                </div>
              )}

              <h2 className="text-3xl font-bold dark:text-white">
                {formatCurrency(finalPrice)}
              </h2>

              <p className="text-base text-primary mt-2">
                12x de {formatCurrency(finalPrice / 12)} sem juros
              </p>
            </div>

            <div
              className={`flex justify-between items-center mb-6 ${stock === 0 ? 'opacity-50 cursor-not-allowed' : ''
                }`}
            >
              <p className="text-xl dark:text-white block mb-2 font-medium">
                Quantidade
              </p>

              <div className="flex items-center border border-primary/30 rounded-lg w-fit">
                <button
                  type="button"
                  className="dark:text-slate-400 hover:bg-slate-500/10 font-semibold px-3 py-2 hover:rounded-l-lg cursor-pointer"
                  onClick={() => setQuantity(prev => Math.max(1, prev - 1))}
                >
                  -
                </button>

                <span className="dark:text-white font-semibold px-4 py-2 border-x border-primary/30">
                  {quantity}
                </span>

                <button
                  type="button"
                  disabled={quantity >= stock}
                  className="dark:text-slate-400 hover:bg-slate-500/10 font-semibold px-3 py-2 hover:rounded-r-lg disabled:opacity-30 disabled:cursor-not-allowed cursor-pointer"
                  onClick={() => setQuantity(prev => Math.min(stock, prev + 1))}
                >
                  +
                </button>
              </div>
            </div>

            {stock === 0 ? (
              <span className="block w-full text-center py-3 rounded-lg bg-red-500/10 text-red-500 font-semibold">
                Produto indisponível
              </span>
            ) : (
              <>
                <button
                  type='button'
                  className="flex items-center justify-center gap-2
      w-full
      bg-primary
      hover:bg-primary-hover
      text-white
      font-semibold
      border-2
      border-primary
      py-2
      rounded-lg
      mb-3
      transition
      cursor-pointer"
                >
                  <Zap />
                  Comprar Agora
                </button>

                <button
                  type='button'
                  onClick={(e) => {
                    e.stopPropagation()

                    if (product.variations?.[0]?.stock === 0) return;

                    addToCart(product)
                  }}
                  className="flex items-center justify-center gap-2
      w-full
      border-2
      border-primary/30
      hover:bg-primary-hover
      text-primary
      hover:text-white
      font-semibold
      cursor-pointer
      py-2
      rounded-lg
      transition"
                >
                  <ShoppingCart />
                  Adicionar ao Carrinho
                </button>
              </>
            )}

            <div className="mt-5 border-t border-primary/30 pt-4">
              <p className="dark:text-white font-semibold mb-3">
                Calcular Frete
              </p>

              <div className="flex gap-2">
                <input
                  type="text"
                  placeholder="Digite seu CEP"
                  className="
          flex-1
          p-2
          dark:text-white
          rounded-lg
          border
          border-primary/30
        "
                />

                <button type='button'
                  className="
          px-3
          rounded-lg
          bg-blue-600
          text-white
        "
                >
                  OK
                </button>
              </div>
            </div>

          </div>
        </div>
        <section className="
  w-full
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
  py-6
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
            <Shield className='text-primary w-8 h-8' />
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
      </section>
      <div className="md:w-[90%] flex flex-col p-4 mt-4 gap-2 dark:text-white  bg-white
  dark:bg-slate-900
  border
  border-primary/30
  rounded-xl">
        <h1 className="text-3xl font-bold ">Informações do Produto</h1>
        <p className='mt-3'>{product.description}</p>
      </div>
      <div className="md:w-[90%] flex flex-col p-4 mt-4 gap-2  bg-white
  dark:bg-slate-900
  border
  border-primary/30
  rounded-xl">
        <h1 className="text-3xl font-bold dark:text-white">Ficha técnica</h1>

        <div className="mt-4 mb-6 border border-zinc-200 dark:border-zinc-700 rounded-lg overflow-hidden">
          {product.product_specifications?.map(spec => (
            <div
              key={spec.id}
              className="flex justify-between items-center px-4 py-3 border-b border-zinc-200 dark:border-zinc-700 last:border-b-0"
            >
              <span className="text-zinc-500 dark:text-zinc-400">
                {spec.key}
              </span>

              <span className="font-semibold dark:text-white text-right">
                {spec.value}
              </span>
            </div>
          ))}
        </div>
      </div>
      <Footer />
    </div>

  )
}