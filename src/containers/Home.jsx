import { BandageIcon, CreditCard, Headset, ShoppingBag, TruckIcon } from 'lucide-react';
import Banners from '../components/Banners';
import Categories from '../components/Categories';
import Footer from '../components/Footer';
import Header from '../components/Header';
import { Loading } from '../components/Loading';
import ProductCard from '../components/ProductCard';
import { useCategory } from '../hooks/useCategory';
import { useProduct } from '../hooks/useProduct';


function Home() {
  const { loading } = useCategory()
  const { products } = useProduct();



  if (loading) {
    return <Loading />;
  }


  return (
    <div
      className="
      flex
      flex-col
      items-center
      w-full
      min-h-screen
      bg-slate-100
      dark:bg-black
      transition-colors
      duration-300
    "
    >
      <Header />


      <div className="flex justify-center mt-1 w-[90%]">
        <Banners />
      </div>

      <Categories />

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

      <div className='flex w-full justify-center pt-10'>
        <ProductCard
          products={products}
          loading={loading}
        />
      </div>
      <Footer />
    </div>
  );
}

export default Home;