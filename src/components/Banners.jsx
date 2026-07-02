import { useEffect, useState } from "react";
import api from "../services/api";

import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, Autoplay } from "swiper/modules";

import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import { useBanners } from "../hooks/useBanners.jsx";
import { useTheme } from "../context/ThemeContext.jsx";

export function Banners() {
  const { theme } = useTheme()
  const { banners, loading } = useBanners()

  if (loading) {
    return <p>Carregando...</p>
  }

  if (!banners.length) {
    return null
  }

  const filteredBanners = banners.filter(
    banner => banner.theme === theme
  )

  if (!filteredBanners.length) {
    return null
  }

  return (
    <section className="w-full mt-4 border rounded-xl border-primary/30">
      <Swiper
        modules={[Navigation, Pagination, Autoplay]}
        navigation
        pagination={{ clickable: true }}
        autoplay={{
          delay: 5000,
          disableOnInteraction: false,
        }}
        loop
      >
        {filteredBanners.map((banner) => (
          <SwiperSlide key={banner.id}>
            <img
              src={banner.url}
              alt="Banner"
              className="
                w-full
                h-[200px]
                md:h-[305px]
                object-cover
                rounded-xl
              "
            />
          </SwiperSlide>
        ))}
      </Swiper>
    </section>
  );
}

export default Banners;