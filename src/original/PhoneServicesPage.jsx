import { Link } from "react-router-dom";

export default function PhoneServicesPage() {
  return (
    <main
      className="container page-content phone-catalog my-5"
      id="main-content"
    >
      <nav aria-label="Хлебные крошки">
        <ol className="breadcrumb">
          <li className="breadcrumb-item">
            <Link to="/">{"Главная"}</Link>
          </li>
          <li className="breadcrumb-item active" aria-current="page">
            {"Телефонные услуги"}
          </li>
        </ol>
      </nav>
      <p className="eyebrow">{"MR CYBORG / УСЛУГИ"}</p>
      <h1 className="page-title">
        {"Телефонные услуги"}
        <span className="text-accent">{"."}</span>
      </h1>
      <p className="text-muted mb-4">
        {"Ремонт смартфонов: экран, аккумулятор, камера и разъём зарядки."}
      </p>
      <nav className="category-switch mb-4" aria-label="Категории услуг">
        <Link to="/computer-services">{"Компьютеры"}</Link>
        <Link to="/phone-services" aria-current="page">
          {"Телефоны"}
        </Link>
      </nav>
      <div className="row g-4">
        <div className="col-12 col-md-6 col-lg-6">
          <div className="card h-100 shadow-sm service-card position-relative">
            <img
              className="card-img-top"
              src={import.meta.env.BASE_URL + "images/screen.svg"}
              alt="Замена экрана смартфона"
              width="480"
              height="310"
            />
            <div className="card-body d-flex flex-column">
              <div className="d-flex justify-content-between align-items-start gap-2 mb-2">
                <h2 className="card-title h5 mb-0">
                  <Link
                    className="stretched-link text-decoration-none text-dark"
                    to="/catalog/1"
                  >
                    {"Замена экрана смартфона"}
                  </Link>
                </h2>
                <span className="badge bg-warning text-dark">{"Хит"}</span>
              </div>
              <p className="card-text text-muted">
                {
                  "Оригинальный или совместимый модуль, замена за полтора часа при наличии детали."
                }
              </p>
              <p className="fw-bold fs-5 mt-auto mb-3">{"от 3500 руб."}</p>
              <span className="text-primary">{"Подробнее →"}</span>
            </div>
          </div>
        </div>
        <div className="col-12 col-md-6 col-lg-6">
          <div className="card h-100 shadow-sm service-card position-relative">
            <img
              className="card-img-top"
              src={import.meta.env.BASE_URL + "images/battery.svg"}
              alt="Замена аккумулятора"
              width="480"
              height="310"
            />
            <div className="card-body d-flex flex-column">
              <div className="d-flex justify-content-between align-items-start gap-2 mb-2">
                <h2 className="card-title h5 mb-0">
                  <Link
                    className="stretched-link text-decoration-none text-dark"
                    to="/catalog/2"
                  >
                    {"Замена аккумулятора"}
                  </Link>
                </h2>
              </div>
              <p className="card-text text-muted">
                {"Подберём батарею с нужной ёмкостью, заменим за час."}
              </p>
              <p className="fw-bold fs-5 mt-auto mb-3">{"от 2800 руб."}</p>
              <span className="text-primary">{"Подробнее →"}</span>
            </div>
          </div>
        </div>
        <div className="col-12 col-md-6 col-lg-6">
          <div className="card h-100 shadow-sm service-card position-relative">
            <img
              className="card-img-top"
              src={import.meta.env.BASE_URL + "images/charging.svg"}
              alt="Ремонт разъёма зарядки"
              width="640"
              height="400"
            />
            <div className="card-body d-flex flex-column">
              <h2 className="card-title h5 mb-3">
                <Link
                  className="stretched-link text-decoration-none text-dark"
                  to="/catalog/3"
                >
                  {"Ремонт разъёма зарядки"}
                </Link>
              </h2>
              <p className="card-text text-muted">
                {
                  "Телефон не заряжается или кабель отходит? Проверим разъём и цепь питания, устраним неисправность."
                }
              </p>
              <p className="fw-bold fs-5 mt-auto mb-3">{"от 2400 руб."}</p>
              <span className="text-primary">{"Подробнее →"}</span>
            </div>
          </div>
        </div>
        <div className="col-12 col-md-6 col-lg-6">
          <div className="card h-100 shadow-sm service-card position-relative">
            <img
              className="card-img-top"
              src={import.meta.env.BASE_URL + "images/camera.svg"}
              alt="Замена камеры смартфона"
              width="640"
              height="400"
            />
            <div className="card-body d-flex flex-column">
              <h2 className="card-title h5 mb-3">
                <Link
                  className="stretched-link text-decoration-none text-dark"
                  to="/catalog/4"
                >
                  {"Замена камеры смартфона"}
                </Link>
              </h2>
              <p className="card-text text-muted">
                {
                  "Не работает фокус, появились пятна или камера не включается? Подберём модуль под вашу модель."
                }
              </p>
              <p className="fw-bold fs-5 mt-auto mb-3">{"от 3200 руб."}</p>
              <span className="text-primary">{"Подробнее →"}</span>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
