import { Link } from "react-router-dom";

export default function ServiceSsd({ service }) {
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
            {"Замена SSD и перенос системы"}
          </li>
        </ol>
      </nav>
      <div className="row g-4 align-items-center">
        <div className="col-12 col-lg-6">
          <img
            className="img-fluid rounded"
            src={import.meta.env.BASE_URL + "images/ssd.svg"}
            alt="Замена SSD и перенос системы"
            width="480"
            height="310"
          />
        </div>
        <div className="col-12 col-lg-6">
          <h1 className="page-title">{service.heading}</h1>
          <p className="lead text-muted">
            {
              "Установим совместимый SSD и перенесём систему с файлами, чтобы компьютер быстрее запускался и открывал программы."
            }
          </p>
          <p className="fs-3 fw-bold">{`от ${service.price} руб.`}</p>
          <div className="d-grid gap-2 d-sm-flex mb-4">
            <Link className="btn btn-primary btn-lg" to="/order?service=ssd">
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
              "Точную стоимость согласуем после диагностики до начала работ. Комплектующие оплачиваются отдельно."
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
            <li>{"Проверка совместимости и состояния текущего диска"}</li>
            <li>{"Согласование файлов для переноса и резервной копии"}</li>
            <li>{"Установка SSD и перенос системы с исправного накопителя"}</li>
            <li>
              {"Проверка загрузки системы и сохранности перенесённых файлов"}
            </li>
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
              "От двух часов. Срок зависит от объёма данных и состояния старого диска. SSD оплачивается отдельно."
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
            <p className="mb-0 fw-semibold">{"Обслуживание компьютеров"}</p>
          </div>
        </div>
        <div className="col-12 col-md-4">
          <div className="border rounded bg-white p-3 h-100">
            <span className="text-muted">{"Срок"}</span>
            <p className="mb-0 fw-semibold">{"От 2 часов"}</p>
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
