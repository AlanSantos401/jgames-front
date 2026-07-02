import { BandageIcon, CreditCard, Heart, Shield, Star, TruckIcon } from 'lucide-react';
import Footer from '../components/Footer';
import Header from "../components/Header";


export function Login() {
  const isDark = document.documentElement.classList.contains("dark");

  return (
    <div className="w-full bg-slate-100 dark:bg-black">
      <Header />
      <div className="py-10 md:p-10 flex items-center justify-center dark:bg-black">
        <div
          className="
    flex
    lg:w-[80%]
    rounded-3xl
    overflow-hidden
    border border-primary/30
    bg-white
    dark:bg-slate-900
  "
        >
          <div className="hidden md:flex w-[50%] items-center p-10 bg-[url('/src/assets/bg-login.png')] dark:bg-[url('/src/assets/bg-login-dark.png')] bg-cover bg-center">
            <div className="max-w-md">
              <h1 className="text-4xl font-bold text-slate-900 dark:text-white leading-tight">
                Entre para o
                <br />
                <span className="text-primary">
                  mundo gamer
                </span>
              </h1>

              <p className="mt-4 text-slate-600 dark:text-slate-300">
                Faça login e tenha acesso as melhores ofertas, <br className='hidden lg:flex' /> novidades e vantages exclusivas <br /> na JGames.
              </p>

              <div className="mt-8 space-y-5">
                <div className='flex items-center gap-2'>
                  <Star className='w-6 h-6 text-primary' />
                  <div>
                    <h3 className="font-semibold text-slate-900 dark:text-white">
                      Ofertas exclusivas
                    </h3>
                    <p className="text-sm text-slate-600 dark:text-slate-400">
                      Descontos especiais para clientes cadastrados
                    </p>
                  </div>
                </div>

                <div className='flex items-center gap-2'>
                  <CreditCard className='w-6 h-6 text-primary' />
                  <div>
                    <h3 className="font-semibold text-slate-900 dark:text-white">
                      Acompanhe seus pedidos
                    </h3>
                    <p className="text-sm text-slate-600 dark:text-slate-400">
                      Veja o status e histórico das compras
                    </p>
                  </div>
                </div>

                <div className='flex items-center gap-2'>
                  <Heart className='w-6 h-6 text-primary' />
                  <div>
                    <h3 className="font-semibold text-slate-900 dark:text-white">
                      Lista de desejos
                    </h3>
                    <p className="text-sm text-slate-600 dark:text-slate-400">
                      Salve seus produtos favoritos
                    </p>
                  </div>
                </div>

                <div className='flex items-center gap-2'>
                  <Shield className='w-6 h-6 text-primary' />
                  <div>
                    <h3 className="font-semibold text-slate-900 dark:text-white">
                      Mais segurança
                    </h3>
                    <p className="text-sm text-slate-600 dark:text-slate-400">
                      Sua conta protegida com máxima segurança
                    </p>
                  </div>
                </div>

              </div>
            </div>
          </div>
          <div className='flex flex-col p-10 md:pr-15  md:w-[50%]'>
            <div className='flex flex-col mb-6'>
              <h1 className='text-3xl font-bold dark:text-white'>Login</h1>
              <p className='dark:text-white'>Entre  com sua conta para continuar</p>
            </div>
            <div className='w-full flex flex-col py-10 mb-6'>
              <p className='dark:text-white'>E-mail</p>
              <input
                type="text"
                placeholder="seu@email.com"
                className="
              h-10
              px-2
              mt-1
              bg-white
              dark:bg-bg-secondary
              border
              border-primary
              rounded-sm
              text-slate-900
              dark:text-white
              outline-none
              placeholder:text-gray-400
            "
              />
              <p className='mt-3 dark:text-white'>Senha</p>
              <input
                type="text"
                placeholder="Digite sua senha"
                className="
              h-10
              px-2
              mt-1
              bg-white
              dark:bg-bg-secondary
              border
              border-primary
              rounded-sm
              text-slate-900
              dark:text-white
              outline-none
              placeholder:text-gray-400
            "
              />
              <a href='/home' className='text-primary mt-1'>
                Esqueceu a senha?
              </a>
            </div>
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
              Entrar
            </button>
            <p className='dark:text-white text-center'>Não tem uma conta? <a href='/cadastrar' className='text-primary hover:border-b'>Cadastre-se</a></p>
          </div>
        </div>


      </div>
      <section className="
      w-[86%]
      md:w-[91%]
  lg:w-[76%]
  mx-auto
  grid
  grid-cols-1
  md:grid-cols-2
  place-items-center
  lg:flex
  justify-center
  items-center
  mt-2
  gap-12
  px-10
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
          <Shield className='text-primary w-8 h-8' />
          <div>
            <p className='text-primary font-bold'>COMPRA SEGURA</p>
            <p className='dark:text-white/70'>Seus dados protegidos</p>
          </div>
        </div>
      </section>
      <Footer />
    </div>
  )
}

export default Login