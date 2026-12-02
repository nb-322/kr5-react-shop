import { useEffect } from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import Header from './components/Header';
import HomePage from './pages/HomePage';
import CatalogPage from './pages/CatalogPage';
import ProductPage from './pages/ProductPage';
import CartPage from './pages/CartPage';
import OrderPage from './pages/OrderPage';
import NotFoundPage from './pages/NotFoundPage';
import './App.css';
export default function App(){
 const {pathname,search}=useLocation();
 useEffect(()=>{window.scrollTo(0,0);document.title=`ShopProject — ${pathname==='/catalog'?'Каталог':pathname==='/cart'?'Корзина':pathname==='/order'?'Заявка':'Магазин техники'}`;document.querySelector('main')?.focus();},[pathname]);
 return <><a className="skip-link" href="#main">К содержимому</a><Header/><main id="main" tabIndex={-1} className="container main"><Routes><Route path="/" element={<HomePage/>}/><Route path="/catalog" element={<CatalogPage/>}/><Route path="/catalog/:productId" element={<ProductPage/>}/><Route path="/cart" element={<CartPage/>}/><Route path="/order" element={<OrderPage key={search}/>}/><Route path="*" element={<NotFoundPage/>}/></Routes></main><footer><div className="container footer__inner"><div className="brand">Shop<span>Project</span><small>Техника для твоих идей</small></div><p>Бочко Никита Сергеевич · ЭФБО-05-25<br/>КР № 5 · React SPA · 2026</p></div></footer></>;
}
