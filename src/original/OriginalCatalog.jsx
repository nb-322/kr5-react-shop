import { Link } from "react-router-dom";
import CatalogExplorer from "../components/CatalogExplorer";
export default function OriginalCatalog() {
  return (
    <main className="container page-content my-5" id="main-content">
      <nav aria-label="Хлебные крошки">
        <ol className="breadcrumb">
          <li className="breadcrumb-item">
            <Link to="/">{"Главная"}</Link>
          </li>
          <li className="breadcrumb-item active" aria-current="page">
            {"Услуги"}
          </li>
        </ol>
      </nav>
      <p className="eyebrow">{"Ремонт и апгрейд"}</p>
      <h1 className="page-title mb-4">
        {"Какая техника"}
        <br />
        {"нуждается в помощи?"}
      </h1>
      <div className="row g-4 category-grid">
        <div className="col-12 col-md-6">
          <Link className="category-card" to="/computer-services">
            <span className="contact-label">{"01 / PC & LAPTOP"}</span>
            <h2>{"Компьютерные услуги"}</h2>
            <p className="text-muted">
              {
                "Ремонт ПК и ноутбуков, охлаждение, восстановление данных, установка системы и киберспортивный апгрейд."
              }
            </p>
            <span className="category-link">
              {"Перейти к услугам "}
              <span aria-hidden="true">{"↗"}</span>
            </span>
          </Link>
        </div>
        <div className="col-12 col-md-6">
          <Link className="category-card" to="/phone-services">
            <span className="contact-label">{"02 / SMARTPHONE"}</span>
            <h2>{"Телефонные услуги"}</h2>
            <p className="text-muted">
              {
                "Экран, аккумулятор, камера и разъём зарядки. Подберём детали под вашу модель и проверим устройство после ремонта."
              }
            </p>
            <span className="category-link">
              {"Перейти к услугам "}
              <span aria-hidden="true">{"↗"}</span>
            </span>
          </Link>
        </div>
      </div>
      <CatalogExplorer />
    </main>
  );
}
