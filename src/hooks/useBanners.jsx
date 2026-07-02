import { useEffect, useState } from "react";
import { getBanners } from "../services/bannerService.jsx";


export  function useBanners() {
  const  [banners, setBanners] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    async function loadBanners() {
      try {
       const data = await getBanners()

       setBanners(data)
      } catch (error) {
        console.error('Erro ao buscar banners:', error);
      } finally {
        setLoading(false);
      }
    
    }
    loadBanners();
  },[])

  
  return {
    banners,
    loading,
  };
}