import { Link } from "react-router-dom";

export default function ServiceBattery({ service }) {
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
            <Link to="/phone-services">{"Телефонные услуги"}</Link>
          </li>
          <li className="breadcrumb-item active" aria-current="page">
            {"Замена аккумулятора"}
          </li>
        </ol>
      </nav>
      <div className="row g-4 align-items-center">
        <div className="col-12 col-lg-6">
          <img
            className="img-fluid rounded"
            src={import.meta.env.BASE_URL + "images/battery.svg"}
            alt="Замена аккумулятора"
            width="480"
            height="310"
          />
        </div>
        <div className="col-12 col-lg-6">
          <h1 className="page-title">{service.heading}</h1>
          <p className="lead text-muted">
            {
              "Подбираем совместимый аккумулятор и возвращаем устройству автономность."
            }
          </p>
          <p className="fs-3 fw-bold">{`от ${service.price} руб.`}</p>
          <div className="d-grid gap-2 d-sm-flex mb-4">
            <Link
              className="btn btn-primary btn-lg"
              to="/order?service=battery"
            >
              {"Оставить заявку"}
            </Link>
            <Link
              className="btn btn-outline-secondary btn-lg"
              to="/phone-services"
            >
              {"Телефонные услуги"}
            </Link>
          </div>
          <p className="text-muted">
            {"Точную стоимость согласуем после диагностики до начала работ."}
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
            <li>{"Проверка состояния аккумулятора и цепи зарядки"}</li>
            <li>{"Подбор батареи под модель устройства"}</li>
            <li>{"Замена аккумулятора и сборка корпуса"}</li>
            <li>{"Проверка зарядки и работы устройства"}</li>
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
              "При наличии подходящего аккумулятора — от одного часа. Срок заказа редкой батареи согласуем отдельно."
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
            <p className="mb-0 fw-semibold">{"Ремонт мобильной техники"}</p>
          </div>
        </div>
        <div className="col-12 col-md-4">
          <div className="border rounded bg-white p-3 h-100">
            <span className="text-muted">{"Срок"}</span>
            <p className="mb-0 fw-semibold">{"От 1 часа"}</p>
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
