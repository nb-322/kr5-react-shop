import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { useShop } from "../context/ShopContext";
import { readStorage, writeStorage } from "../utils/storage";
import { useEffect } from "react";
export default function Header() {
  const { count } = useShop();
  const [expanded, setExpanded] = useState(false);
  const [theme, setTheme] = useState(() =>
    readStorage("mr-cyborg-react-theme", "dark") === "light" ? "light" : "dark",
  );
  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    document.body.dataset.bsTheme = theme;
    writeStorage("mr-cyborg-react-theme", theme);
  }, [theme]);
  return (
    <header className="navbar navbar-expand-xl navbar-dark">
      <div className="container">
        <Link className="navbar-brand" to="/">
          MR CYBORG<span className="brand-dot">.</span>
        </Link>
        <button
          className="navbar-toggler"
          aria-label="Открыть меню"
          aria-expanded={expanded}
          aria-controls="mainNavbar"
          onClick={() => setExpanded(!expanded)}
        >
          <span className="navbar-toggler-icon" />
        </button>
        <nav
          id="mainNavbar"
          className={`collapse navbar-collapse ${expanded ? "show" : ""}`}
          aria-label="Основное меню"
          onClick={(event) => {
            if (event.target.closest("a")) setExpanded(false);
          }}
        >
          <div className="navbar-nav ms-auto gap-xl-3 align-items-xl-center">
            <NavLink className="nav-link" to="/" end>
              Главная
            </NavLink>
            <NavLink className="nav-link" to="/catalog">
              Все услуги
            </NavLink>
            <NavLink className="nav-link" to="/contacts">
              Контакты
            </NavLink>
            <NavLink className="nav-link" to="/cart">
              Корзина <span className="counter">{count}</span>
            </NavLink>
            <NavLink className="btn btn-primary" to="/order">
              Оставить заявку
            </NavLink>
          </div>
        </nav>
        <div className="site-tools">
          <Link className="tool-button" to="/catalog?category=computer">
            Компьютерные услуги
          </Link>
          <Link className="tool-button" to="/catalog?category=phone">
            Телефонные услуги
          </Link>
          <button
            className="tool-button ms-auto"
            onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
          >
            {theme === "dark" ? "Светлая тема" : "Тёмная тема"}
          </button>
        </div>
      </div>
    </header>
  );
}
