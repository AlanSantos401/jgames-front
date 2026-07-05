import { ChevronDown, Search, ShoppingCart, User } from 'lucide-react';
import { useState } from "react";
import { Link, useNavigate } from 'react-router-dom';
import logo from '../assets/logo.png';
import { useCart } from '../context/CartContext';
import ThemeToggle from './ThemeToggle';

export function Header() {
  const navigate = useNavigate()
  const { totalItems } = useCart()
  const [search, setSearch] = useState("");

function handleSearch(e) {
    e.preventDefault();

    if (!search.trim()) return;

    navigate(`/search?q=${encodeURIComponent(search)}`);
}

  return (
    <header className="w-full bg-white dark:bg-bg border-b border-primary/30">
      <div className="p-3 md:px-5 mx-auto md:h-21 flex items-center justify-between">

        <div className="flex items-center  p-2 px-4 hover:rounded-xl hover:bg-black/5 dark:hover:bg-white/5">
          <img src={logo} alt="JGames" className="w-12 md:w-15" />

          <Link
            to="/"
            className="flex justify-center items-center text-2xl md:text-3xl font-bold text-primary"
          >
            JGames
          </Link>
        </div>

        <div className="hidden md:flex md:w-[300px] lg:w-[600px]">
          <form
            className="flex w-full"
            onSubmit={handleSearch}
          >
            <input
              type="text"
              placeholder="Busque por produtos, categorias..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="
        flex-1
        h-11
        px-4
        bg-white
        dark:bg-bg-secondary
        border
        border-primary
        rounded-l-md
        text-slate-900
        dark:text-white
        outline-none
        placeholder:text-gray-400
      "
            />

            <button
              type="submit"
              className="
        w-14
        flex
        items-center
        cursor-pointer
        justify-center
        bg-primary
        rounded-r-md
        hover:bg-primary-hover
        transition
      "
            >
              <Search size={20} color="white" />
            </button>
          </form>
        </div>
        <div className="flex items-center pt-2 md:pt-0 gap-4 lg:gap-10">
          <div className='hidden md:flex'>
            <ThemeToggle />
          </div>
          <div className="flex items-center gap-2 ">
            <User
              size={28}
              className="text-primary"
            />

            <div className="leading-4" >
              <button
                type="button"
                onClick={() => navigate('/login')}
                className="text-sm text-primary hover:border-b cursor-pointer">
                Entrar
              </button>

              <div className="flex items-center gap-1">
                <p className="hidden lg:flex ext-slate-900 dark:text-white font-medium">
                  Minha conta
                </p>

                <ChevronDown
                  size={15}
                  className="text-white"
                />
              </div>
            </div>
          </div>

          <button
          type='button'
            onClick={() => navigate("/carrinho")}
            className="relative flex items-center gap-3 cursor-pointer"
          >
            <ShoppingCart
              size={30}
              className="text-primary"
            />

            <span
              className="
      absolute
      -top-3
      left-4
      w-5
      h-5
      rounded-full
      bg-primary
      text-white
      text-xs
      flex
      items-center
      justify-center
    "
            >
              {totalItems}
            </span>

            <div>
              <p className="text-xs text-gray-400">
                {totalItems} {totalItems === 1 ? "item" : "itens"}
              </p>

              <p className="text-slate-900 dark:text-white font-medium">
                Carrinho
              </p>
            </div>
          </button>

        </div>
      </div>
      <div className="py-2 px-4 mx-auto gap-4 flex md:hidden items-center justify-center">
        <ThemeToggle />
        <div className="flex w-full">
          <input
            type="text"
            placeholder="Busque por produtos, categorias..."
            className="
              flex-1
              h-10
              px-4
              bg-white
              dark:bg-bg-secondary
              border
              border-primary
              rounded-l-md
              text-slate-900
              dark:text-white
              outline-none
              placeholder:text-gray-400
            "
          />

          <button
            type="button"
            className="
              w-14
              flex
              items-center
              cursor-pointer
              justify-center
              bg-primary
              rounded-r-md
              hover:bg-primary-hover
              transition
            "
          >
            <Search size={20} color="white" />
          </button>
        </div>
      </div>
    </header>
  );
}

export default Header