import { Link, useLocation } from "react-router-dom";
import { ServiceTools } from "./ServiceAssistant";
export default function Header() {
  const { pathname } = useLocation();
  return (
    <nav
      className="navbar navbar-expand-xl navbar-dark"
      aria-label="Основное меню"
    >
      <div className="container">
        <Link className="navbar-brand" to="/">
          {"MR CYBORG"}
          <span className="brand-dot" aria-hidden="true">
            {"."}
          </span>
        </Link>
        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#mainNavbar"
          aria-controls="mainNavbar"
          aria-expanded="false"
          aria-label="Открыть меню"
        >
          <span className="navbar-toggler-icon"></span>
        </button>
        <div className="collapse navbar-collapse" id="mainNavbar">
          <ul className="navbar-nav ms-auto align-items-xl-center gap-xl-2">
            <li className="nav-item">
              <Link
                className={pathname === "/" ? "nav-link active" : "nav-link"}
                aria-current={pathname === "/" ? "page" : undefined}
                to="/"
              >
                {"Главная"}
              </Link>
            </li>
            <li className="nav-item">
              <Link
                className={
                  pathname === "/computer-services"
                    ? "nav-link active"
                    : "nav-link"
                }
                aria-current={
                  pathname === "/computer-services" ? "page" : undefined
                }
                to="/computer-services"
              >
                {"Компьютерные услуги"}
              </Link>
            </li>
            <li className="nav-item">
              <Link
                className={
                  pathname === "/phone-services"
                    ? "nav-link active"
                    : "nav-link"
                }
                aria-current={
                  pathname === "/phone-services" ? "page" : undefined
                }
                to="/phone-services"
              >
                {"Телефонные услуги"}
              </Link>
            </li>
            <li className="nav-item">
              <Link
                className={
                  pathname === "/contacts" ? "nav-link active" : "nav-link"
                }
                aria-current={pathname === "/contacts" ? "page" : undefined}
                to="/contacts"
              >
                {"Контакты"}
              </Link>
            </li>
            <li className="nav-item ms-xl-3 my-2 my-xl-0">
              <Link className="btn btn-primary w-100" to="/order">
                {"Оставить заявку "}
                <span aria-hidden="true">{"↗"}</span>
              </Link>
            </li>
          </ul>
        </div>
        <ServiceTools />
      </div>
    </nav>
  );
}
