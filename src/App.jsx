import { useEffect } from "react";
import { Routes, Route, useLocation } from "react-router-dom";
import Header from "./components/Header";
import Footer from "./components/Footer";
import ServiceAssistant from "./components/ServiceAssistant";
import HomePage from "./pages/HomePage";
import CatalogPage from "./pages/CatalogPage";
import ProductPage from "./pages/ProductPage";
import CartPage from "./pages/CartPage";
import OrderPage from "./pages/OrderPage";
import ContactsPage from "./pages/ContactsPage";
import NotFoundPage from "./pages/NotFoundPage";
import "./App.css";
export default function App() {
  const { pathname, search } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
    const titles = {
      "/": "Ремонт и апгрейд техники",
      "/catalog": "Каталог услуг",
      "/cart": "Корзина услуг",
      "/order": "Заявка на ремонт",
      "/contacts": "Контакты",
    };
    document.title = `${titles[pathname] || "Услуга"} — MR CYBORG`;
    document.querySelector("main")?.focus();
  }, [pathname]);
  return (
    <>
      <a className="skip-link" href="#main">
        К содержимому
      </a>
      <Header />
      <main id="main" tabIndex={-1} className="container main">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/catalog" element={<CatalogPage />} />
          <Route
            path="/catalog/:productId"
            element={<ProductPage key={pathname} />}
          />
          <Route path="/cart" element={<CartPage />} />
          <Route path="/order" element={<OrderPage key={search} />} />
          <Route path="/contacts" element={<ContactsPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </main>
      <Footer />
      <ServiceAssistant />
    </>
  );
}
