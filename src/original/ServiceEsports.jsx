import { Link } from "react-router-dom";

export default function ServiceEsports({ service }) {
  return (
    <main
      className="container page-content service-detail my-5"
      id="main-content"
    >
      <nav aria-label="Хлебные крошки">
        <ol className="breadcrumb">
          <li className="breadcrumb-item">
            <Link to="/">{"Главная"}</Link>
          </li>
          <li className="breadcrumb-item">
            <Link to="/computer-services">{"Компьютерные услуги"}</Link>
          </li>
          <li className="breadcrumb-item active" aria-current="page">
            {"Анализ и апгрейд ПК для киберспорта"}
          </li>
        </ol>
      </nav>
      <div className="row g-4 align-items-center">
        <div className="col-12 col-lg-6">
          <img
            className="img-fluid rounded"
            src={import.meta.env.BASE_URL + "images/hero.svg"}
            alt="Анализ и апгрейд ПК для киберспорта"
            width="480"
            height="310"
          />
        </div>
        <div className="col-12 col-lg-6">
          <h1 className="page-title">{service.heading}</h1>
          <p className="lead text-muted">
            {
              "Готовим ПК под вашу игру, монитор и бюджет: анализируем производительность, подбираем апгрейд и настраиваем систему."
            }
          </p>
          <p className="fs-3 fw-bold">{`от ${service.price} руб.`}</p>
          <div className="d-grid gap-2 d-sm-flex mb-4">
            <Link
              className="btn btn-primary btn-lg"
              to="/order?service=esports"
            >
              {"Оставить заявку"}
            </Link>
            <Link
              className="btn btn-outline-secondary btn-lg"
              to="/computer-services"
            >
              {"Компьютерные услуги"}
            </Link>
          </div>
          <p className="text-muted">
            {
              "Скидка на работы по уровню FACEIT: 1–3 — 5%, 4–6 — 10%, 7–9 — 15%, 10 — 20%. Уровень подтверждается профилем. Без рейтинга — базовая цена."
            }
          </p>
        </div>
      </div>
      <ul className="nav nav-tabs mt-5" role="tablist">
        <li className="nav-item" role="presentation">
          <button
            className="nav-link active"
            id="about-tab"
            data-bs-toggle="tab"
            data-bs-target="#about"
            type="button"
            role="tab"
            aria-controls="about"
            aria-selected="true"
          >
            {"Что входит"}
          </button>
        </li>
        <li className="nav-item" role="presentation">
          <button
            className="nav-link"
            id="terms-tab"
            data-bs-toggle="tab"
            data-bs-target="#terms"
            type="button"
            role="tab"
            aria-controls="terms"
            aria-selected="false"
          >
            {"Сроки"}
          </button>
        </li>
        <li className="nav-item" role="presentation">
          <button
            className="nav-link"
            id="warranty-tab"
            data-bs-toggle="tab"
            data-bs-target="#warranty"
            type="button"
            role="tab"
            aria-controls="warranty"
            aria-selected="false"
          >
            {"Гарантия"}
          </button>
        </li>
      </ul>
      <div className="tab-content border border-top-0 rounded-bottom p-4 bg-white">
        <div
          className="tab-pane fade show active"
          id="about"
          role="tabpanel"
          aria-labelledby="about-tab"
          tabIndex="0"
        >
          <ul className="mb-0">
            <li>{"Замер FPS, просадок и температур в выбранной игре"}</li>
            <li>{"Поиск узких мест процессора, видеокарты и памяти"}</li>
            <li>{"Подбор и установка согласованных комплектующих"}</li>
            <li>{"Настройка системы и игры, отчёт с тестами до и после"}</li>
          </ul>
        </div>
        <div
          className="tab-pane fade"
          id="terms"
          role="tabpanel"
          aria-labelledby="terms-tab"
          tabIndex="0"
        >
          <p className="mb-0">
            {
              "Срок зависит от объёма работ и наличия комплектующих. Целевой FPS согласуем после диагностики. Комплектующие оплачиваются отдельно."
            }
          </p>
        </div>
        <div
          className="tab-pane fade"
          id="warranty"
          role="tabpanel"
          aria-labelledby="warranty-tab"
          tabIndex="0"
        >
          <p className="mb-0">
            {
              "Условия гарантии на работы и комплектующие фиксируем в заказе. На выполненные работы — 6 месяцев."
            }
          </p>
        </div>
      </div>
      <div className="row g-3 mt-4">
        <div className="col-12 col-md-4">
          <div className="border rounded bg-white p-3 h-100">
            <span className="text-muted">{"Направление"}</span>
            <p className="mb-0 fw-semibold">{"Киберспорт"}</p>
          </div>
        </div>
        <div className="col-12 col-md-4">
          <div className="border rounded bg-white p-3 h-100">
            <span className="text-muted">{"Срок"}</span>
            <p className="mb-0 fw-semibold">{"После диагностики"}</p>
          </div>
        </div>
        <div className="col-12 col-md-4">
          <div className="border rounded bg-white p-3 h-100">
            <span className="text-muted">{"Передача техники"}</span>
            <p className="mb-0 fw-semibold">{"В сервисе или курьером"}</p>
          </div>
        </div>
      </div>
    </main>
  );
}
