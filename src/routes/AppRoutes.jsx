import { Route, Routes } from 'react-router-dom';
import Cadastrar from '../containers/Cadastrar';
import Cart from '../containers/Cart';
import CategoryPage from '../containers/CategoryPage';
import Home from '../containers/Home';
import Login from '../containers/Login';
import ProductDetails from '../containers/ProductDetails';
import Search from '../containers/Search';



function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/produto/:id" element={<ProductDetails />} />
      <Route path="/categoria/:slug" element={<CategoryPage />} />
      <Route path='/login' element={<Login />} />
      <Route path='/cadastrar' element={<Cadastrar />} />
      <Route path='/carrinho' element={<Cart />} />
      <Route path="/search" element={<Search />} />

    </Routes>

  );
}

export default AppRoutes;