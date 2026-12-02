import { Link } from "react-router-dom";

export default function OriginalFooter() {
  return (
    <footer className="site-footer" id="site-footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-identity">
            <Link className="footer-brand" to="/">
              {"MR CYBORG"}
              <span aria-hidden="true">{"."}</span>
            </Link>
            <p className="footer-description">
              {"Возвращаем технику в строй."}
              <br />
              {"Ремонтируем, настраиваем и помогаем выбрать апгрейд."}
            </p>
          </div>
          <nav className="footer-column" aria-label="Навигация в футере">
            <h2 className="footer-heading">{"Навигация"}</h2>
            <Link className="footer-link" to="/">
              {"Главная"}
            </Link>
            <Link className="footer-link" to="/computer-services">
              {"Компьютерные услуги"}
            </Link>
            <Link className="footer-link" to="/phone-services">
              {"Телефонные услуги"}
            </Link>
          </nav>
          <div className="footer-column">
            <h2 className="footer-heading">{"На связи"}</h2>
            <a className="footer-link footer-icon-link" href="tel:+79198998436">
              <svg
                className="footer-icon"
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                width="17"
                height="17"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
                focusable="false"
              >
                <path d="M7 3H4a1 1 0 0 0-1 1c0 9.4 7.6 17 17 17a1 1 0 0 0 1-1v-3l-5-2-2 2a14 14 0 0 1-7-7l2-2Z"></path>
              </svg>
              <span>{"+7 (919) 899-84-36"}</span>
            </a>
            <p className="footer-schedule">
              <span className="uptime-dot" aria-hidden="true"></span>
              <span className="footer-uptime-label">{"UPTIME"}</span>
              {" 08:00–22:00"}
            </p>
            <p className="footer-timezone">{"Ежедневно · МСК"}</p>
            <a
              className="footer-link footer-email footer-icon-link"
              href="mailto:MISTER_CYBORG@yandex.ru"
            >
              <svg
                className="footer-icon"
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                width="17"
                height="17"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
                focusable="false"
              >
                <rect x="3" y="5" width="18" height="14" rx="3"></rect>
                <path d="m4 7 8 6 8-6"></path>
              </svg>
              <span>{"MISTER_CYBORG@yandex.ru"}</span>
            </a>
          </div>
          <div className="footer-column footer-location">
            <h2 className="footer-heading">{"MR CYBORG в Москве"}</h2>
            <address>
              <Link
                className="footer-link footer-icon-link footer-address"
                to="/contacts#location"
              >
                <svg
                  className="footer-icon"
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  width="17"
                  height="17"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                  focusable="false"
                >
                  <path d="M19 10c0 5-7 11-7 11S5 15 5 10a7 7 0 1 1 14 0Z"></path>
                  <circle cx="12" cy="10" r="2.5"></circle>
                </svg>
                <span>
                  {"Бульвар Генерала"}
                  <br />
                  {"Карбышева, 18к3"}
                </span>
              </Link>
            </address>
            <a
              className="btn btn-primary footer-route"
              href="https://yandex.ru/maps/?rtext=~55.781312%2C37.474210&rtt=auto"
              target="_blank"
              rel="noopener noreferrer"
            >
              {"Построить маршрут "}
              <span aria-hidden="true">{"↗"}</span>
            </a>
          </div>
        </div>
        <div className="footer-bottom">
          <small>{"© 2026 MR CYBORG. Все права защищены."}</small>
          <a
            className="footer-top"
            href="#main-content"
            aria-label="Вернуться к началу страницы"
          >
            <span aria-hidden="true">{"↑"}</span>
          </a>
        </div>
      </div>
    </footer>
  );
}
