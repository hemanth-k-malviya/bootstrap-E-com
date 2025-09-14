import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';
import Header from './Common/Header';
import './assets/Css/style.css'
import ProductListing from './Components/ProductListing';
import { BrowserRouter, Route, Routes } from 'react-router';
import HomePage from './Components/HomePage';
import ContactUs from './Components/ContactUs';
import AboutUs from './Components/AboutUs';
import ProductDetails from './Components/ProductDetails';
import RootLayout from './Common/RootLayout';
import OrderPlacement from './Components/OrderPlacement';

createRoot(document.getElementById('root')).render(

  <>
    <BrowserRouter>
      <Routes>

        <Route element={<RootLayout />}>
          <Route path='/' element={<HomePage />} />
          <Route path='product-list' element={<ProductListing />} />
          <Route path='about-us' element={<AboutUs />} />
          <Route path='contact-us' element={<ContactUs />} />
          <Route path='product-list/details/:id?' element={<ProductDetails/>} />
            <Route path='order-placed' element={<OrderPlacement />} />
        </Route>

      </Routes>
    </BrowserRouter>

  </>,
)
