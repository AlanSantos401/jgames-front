import logo from '../assets/logo.png'
import boleto from "../assets/svg/boleto.svg"
import elo from "../assets/svg/elo.svg"
import mastercard from "../assets/svg/mastercard.svg"
import visa from "../assets/svg/visa.svg"

export function Footer() {
  return (
    <footer className='w-full border-t-1 p-2 pt-8 border-primary/30 mt-8 bg-white dark:bg-slate-900'>
      <div className='flex flex-col'>
        <div className='flex justify-center items-center gap-2'>
          <img src={logo} alt="logo" className="w-12 md:w-20" /> <p className='text-2xl font-bold text-primary dark:text-white'>JGAMES</p>
        </div>
        <div className='flex gap-5 justify-center dark:text-white'>
          <p>Política de Privacidade
          </p> <p>Central de Atendimento</p>
        </div>
      </div>
      <div className='hidden md:flex flex-col p-8 dark:text-white'>
        <p>Cliente, para comprar nesse site você não precisa compartilhar seus dados com o dono da página.</p>
        <p>Para sua segurança, basta adicionar o produto à sacola e seguir o processo de compra online. Nunca entregue dinheiro ou passe dados de seu cartão de crédito ao divulgador.</p>
      </div>
      <div className='flex md:hidden flex-col p-4 dark:text-white'>
        <p>Cliente, para comprar nesse site você não precisa compartilhar seus dados com o dono da página. Para sua segurança, basta adicionar o produto à sacola e seguir o processo de compra online. Nunca entregue dinheiro ou passe dados de seu cartão de crédito ao divulgador.</p>
      </div>
      <div className='flex flex-col justify-center px-4 md:px-8 dark:text-white'>
        <p>Pague com:</p>
        <div className='flex items-center gap-3'>
          <img src={boleto} alt="boleto" className='h-12' />
          <img src={visa} alt="visa" className=' h-12' />
          <img src={mastercard} alt="mastercard" className='h-12' />
          <img src={elo} alt="elo" className='h-15' />
        </div>
      </div>

      <div className='flex justify-center items-center p-2 md:p-6 text-base dark:text-white'>
        <p>Desenvolvido por - {" "} <strong>Alan dos Santos</strong> ©</p>
      </div>
    </footer>
  )
}

export default Footer