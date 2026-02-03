
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import './App.css';
import TopBar from './navbar/TopBar';
import LoginSignUp from './pages/login/LoginSignUp';
import Footer from './footer/Footer';
import Shop from './pages/Shop';
import Shopcategory from './pages/Shopcategory';
import Product from './pages/Product';
import Cart from './pages/Cart';
import mens_banner from "../src/components/asset/banner_mens.png"
import womens_banner from "../src/components/asset/banner_women.png"
import kids_banner from "../src/components/asset/banner_kids.png"
import Checkout from './components/checkout-page/Checkout';
import Login from './pages/login/Login';


function App() {
  return (
    <div >
      <BrowserRouter>
<TopBar />
<Routes>
  <Route path='/' element={<Shop/>}/>
  <Route path='/men' element={<Shopcategory banner={mens_banner} category="men" />} />
  <Route path='/women' element={<Shopcategory banner={womens_banner} category="women" />} />
  <Route path='/kids' element={<Shopcategory banner={kids_banner} category="kid" />} />
  <Route path='/product' element={<Product/>}>
  <Route path=':productID' element={<Product/>}/>
  </Route>
  <Route path='/signup' element={<LoginSignUp />} />
  <Route path='/login' element={<Login/>}/>
  <Route path='/cart' element={<Cart />} />
  <Route path='/checkout' element={<Checkout/>} />
</Routes>
<Footer />
</BrowserRouter>
    </div>
  );
}

export default App;
