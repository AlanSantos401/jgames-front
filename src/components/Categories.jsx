import { Gamepad } from 'lucide-react';
import { useEffect, useState } from 'react';
import { Loading } from '../components/Loading';
import { useCategory } from '../hooks/useCategory';
import { Link } from 'react-router-dom';

export function Categories() {
  const { category, loading } = useCategory()
  const [showAll, setShowAll] = useState()
  const [visibleItems, setVisibleItems] = useState(6)

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth < 768) {
        setVisibleItems(3)
      } else if (window.innerWidth < 1024) {
        setVisibleItems(5)
      } else { setVisibleItems(6) }
    }

    handleResize()
    window.addEventListener("resize", handleResize)

    return () => window.removeEventListener("resize", handleResize)

  })

  if (!category.length) {
    return null
  }

  if (loading) {
    return <Loading />;
  }

  return (
    <section className="w-[90%] mt-8">
      <div className="flex  justify-between items-center gap-2 mb-2">
        <div className='flex items-center gap-2 mb-2'>
          <Gamepad className="text-primary-hover" />
          <p
            className="
            md:text-xl
            font-bold

            text-slate-900
            dark:text-white
          "
          >
            PRINCIPAIS CATEGORIAS
          </p>
        </div>
        <button type='button' onClick={() => setShowAll(!showAll)} className='py-1 px-2 text-primary dark:text-white font-semibold border border-primary rounded-xl cursor-pointer'>
          {showAll ? "Ver menos" : "Ver todas"}
        </button>
      </div>

      <div
        className="
          grid
          grid-cols-3
          md:grid-cols-5
          lg:grid-cols-6
          gap-6
          bg-white
          dark:bg-slate-900
          border
        border-primary/30
          rounded-2xl
          p-3
          shadow-md
        "
      >
        {(showAll ? category : category.slice(0, visibleItems)).map(category => (

          <Link
            key={category.id}
            to={`/categoria/${category.slug}`}
            className="
              flex
              flex-col
              items-center
              p-4
              cursor-pointer

              hover:scale-105
              transition
            "
          >
            <img
              src={`http://localhost:3001/category-file/${category.path}`}
              alt={category.name}
              className="w-30 rounded-2xl object-contain"
            />


            <p
              className="
                mt-3
                text-center
                text-sm
                font-medium

                text-slate-900
                dark:text-white
              "
            >

              {category.name}
            </p>
          </Link>
        ))}
      </div>
    </section>
  )
}

export default Categories;