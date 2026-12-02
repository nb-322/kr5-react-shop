import { pageTitles } from "./original/pageTitles";
import { useEffect } from "react";
import { Routes, Route, Navigate, useLocation } from "react-router-dom";
import Header from "./components/Header";
import Footer from "./original/OriginalFooter";
import ServiceAssistant from "./components/ServiceAssistant";
import HomePage from "./original/OriginalHome";
import CatalogPage from "./original/OriginalCatalog";
import ComputerServicesPage from "./original/ComputerServicesPage";
import PhoneServicesPage from "./original/PhoneServicesPage";
import ContactsPage from "./original/OriginalContacts";
import ProductPage from "./pages/ProductPage";
import OrderPage from "./pages/OrderPage";
import CartPage from "./pages/CartPage";
import NotFoundPage from "./pages/NotFoundPage";
import "./App.css";
export default function App() {
  const { pathname, search, hash } = useLocation();
  useEffect(() => {
    document.title = pageTitles[pathname] || "Страница не найдена — MR CYBORG";
    document.querySelector(".navbar-collapse")?.classList.remove("show");
    document.querySelector(".navbar-toggler")?.setAttribute("aria-expanded", "false");
    if (hash) {
      requestAnimationFrame(() =>
        document.getElementById(hash.slice(1))?.scrollIntoView(),
      );
    } else window.scrollTo(0, 0);
    document.querySelector("main")?.setAttribute("tabindex", "-1");
    document.querySelector("main")?.focus({ preventScroll: true });
  }, [pathname, hash]);
  useEffect(() => {
    if (!("IntersectionObserver" in window) || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const observer = new IntersectionObserver(entries => entries.forEach(entry => {
      if (entry.isIntersecting) { entry.target.classList.add("reveal--visible"); observer.unobserve(entry.target); }
    }), { threshold: .08 });
    document.querySelectorAll(".service-card, .category-card, .contact-card, .repair-terminal").forEach(element => { element.classList.add("reveal"); observer.observe(element); });
    return () => observer.disconnect();
  }, [pathname]);
  return (
    <ServiceAssistant>
      <a className="skip-link" href="#main-content">
        Перейти к содержимому
      </a>
      <Header />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/catalog" element={<CatalogPage />} />
        <Route path="/computer-services" element={<ComputerServicesPage />} />
        <Route path="/phone-services" element={<PhoneServicesPage />} />
        <Route
          path="/catalog/:productId"
          element={<ProductPage key={pathname} />}
        />
        <Route path="/order" element={<OrderPage key={search} />} />
        <Route path="/contacts" element={<ContactsPage />} />
        <Route
          path="/cart"
          element={
            <main
              id="main-content"
              className="container page-content my-5 kr5-explorer"
            >
              <CartPage />
            </main>
          }
        />
        <Route path="/index.html" element={<Navigate to="/" replace />} />
        <Route
          path="*"
          element={
            <main id="main-content" className="container page-content my-5">
              <NotFoundPage />
            </main>
          }
        />
      </Routes>
      <Footer />
    </ServiceAssistant>
  );
}
