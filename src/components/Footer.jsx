import { Link } from "react-router-dom";
export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-identity">
            <Link className="footer-brand" to="/">
              MR CYBORG<span className="brand-dot">.</span>
            </Link>
            <p className="footer-description">
              Возвращаем технику в строй.
              <br />
              Ремонтируем, настраиваем и помогаем выбрать апгрейд.
            </p>
          </div>
          <nav className="footer-column" aria-label="Навигация в подвале">
            <h2 className="footer-heading">Услуги</h2>
            <Link className="footer-link" to="/catalog?category=computer">
              Компьютеры и ноутбуки
            </Link>
            <Link className="footer-link" to="/catalog?category=phone">
              Смартфоны
            </Link>
            <Link className="footer-link" to="/order">
              Заявка на ремонт
            </Link>
          </nav>
          <div className="footer-column">
            <h2 className="footer-heading">На связи</h2>
            <a className="footer-link" href="tel:+79198998436">
              +7 (919) 899-84-36
            </a>
            <p className="footer-schedule">08:00–22:00 · ежедневно · МСК</p>
            <a className="footer-link" href="mailto:MISTER_CYBORG@yandex.ru">
              MISTER_CYBORG@yandex.ru
            </a>
          </div>
          <div className="footer-column">
            <h2 className="footer-heading">MR CYBORG в Москве</h2>
            <address>
              Бульвар Генерала
              <br />
              Карбышева, 18к3
            </address>
            <Link className="footer-link" to="/contacts">
              Как добраться
            </Link>
          </div>
        </div>
        <div className="footer-bottom">
          <small>© 2026 MR CYBORG · Учебный проект</small>
          <small>Бочко Никита Сергеевич · ЭФБО-05-25</small>
        </div>
      </div>
    </footer>
  );
}
