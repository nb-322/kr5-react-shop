import { Link } from "react-router-dom";

export default function ComputerServicesPage() {
  return (
    <main className="container page-content my-5" id="main-content">
      <nav aria-label="Хлебные крошки">
        <ol className="breadcrumb">
          <li className="breadcrumb-item">
            <Link to="/">{"Главная"}</Link>
          </li>
          <li className="breadcrumb-item active" aria-current="page">
            {"Компьютерные услуги"}
          </li>
        </ol>
      </nav>
      <p className="eyebrow">{"MR CYBORG / УСЛУГИ"}</p>
      <h1 className="page-title">
        {"Компьютерные услуги"}
        <span className="text-accent">{"."}</span>
      </h1>
      <p className="text-muted mb-4">
        {"Ремонт, обслуживание и апгрейд ПК и ноутбуков."}
      </p>
      <nav className="category-switch mb-4" aria-label="Категории услуг">
        <Link to="/computer-services" aria-current="page">
          {"Компьютеры"}
        </Link>
        <Link to="/phone-services">{"Телефоны"}</Link>
      </nav>
      <div className="row g-4">
        <div className="col-12 col-md-6 col-lg-4">
          <div className="card h-100 shadow-sm service-card position-relative">
            <img
              className="card-img-top"
              src={import.meta.env.BASE_URL + "images/cooling.svg"}
              alt="Чистка и замена термопасты"
              width="480"
              height="310"
            />
            <div className="card-body d-flex flex-column">
              <div className="d-flex justify-content-between align-items-start gap-2 mb-2">
                <h2 className="card-title h5 mb-0">
                  <Link
                    className="stretched-link text-decoration-none text-dark"
                    to="/catalog/5"
                  >
                    {"Чистка и замена термопасты"}
                  </Link>
                </h2>
                <span className="badge bg-success">{"Сезон"}</span>
              </div>
              <p className="card-text text-muted">
                {
                  "Разбор, чистка системы охлаждения, замена пасты и термопрокладок."
                }
              </p>
              <p className="fw-bold fs-5 mt-auto mb-3">{"от 2200 руб."}</p>
              <span className="text-primary">{"Подробнее →"}</span>
            </div>
          </div>
        </div>
        <div className="col-12 col-md-6 col-lg-4">
          <div className="card h-100 shadow-sm service-card position-relative">
            <img
              className="card-img-top"
              src={import.meta.env.BASE_URL + "images/data.svg"}
              alt="Восстановление данных"
              width="480"
              height="310"
            />
            <div className="card-body d-flex flex-column">
              <div className="d-flex justify-content-between align-items-start gap-2 mb-2">
                <h2 className="card-title h5 mb-0">
                  <Link
                    className="stretched-link text-decoration-none text-dark"
                    to="/catalog/6"
                  >
                    {"Восстановление данных"}
                  </Link>
                </h2>
                <span className="badge bg-danger">{"Срочно"}</span>
              </div>
              <p className="card-text text-muted">
                {
                  "Вытащим файлы с повреждённого диска, флешки или карты памяти."
                }
              </p>
              <p className="fw-bold fs-5 mt-auto mb-3">{"от 4000 руб."}</p>
              <span className="text-primary">{"Подробнее →"}</span>
            </div>
          </div>
        </div>
        <div className="col-12 col-md-6 col-lg-4">
          <div className="card h-100 shadow-sm service-card position-relative">
            <img
              className="card-img-top"
              src={import.meta.env.BASE_URL + "images/laptop.svg"}
              alt="Ремонт материнской платы"
              width="480"
              height="310"
            />
            <div className="card-body d-flex flex-column">
              <div className="d-flex justify-content-between align-items-start gap-2 mb-2">
                <h2 className="card-title h5 mb-0">
                  <Link
                    className="stretched-link text-decoration-none text-dark"
                    to="/catalog/7"
                  >
                    {"Ремонт материнской платы"}
                  </Link>
                </h2>
              </div>
              <p className="card-text text-muted">
                {
                  "Диагностика под микроскопом, пайка компонентов, замена разъёмов."
                }
              </p>
              <p className="fw-bold fs-5 mt-auto mb-3">{"от 5500 руб."}</p>
              <span className="text-primary">{"Подробнее →"}</span>
            </div>
          </div>
        </div>
        <div className="col-12 col-md-6 col-lg-4">
          <div className="card h-100 shadow-sm service-card position-relative">
            <img
              className="card-img-top"
              src={import.meta.env.BASE_URL + "images/software.svg"}
              alt="Установка системы и программ"
              width="480"
              height="310"
            />
            <div className="card-body d-flex flex-column">
              <div className="d-flex justify-content-between align-items-start gap-2 mb-2">
                <h2 className="card-title h5 mb-0">
                  <Link
                    className="stretched-link text-decoration-none text-dark"
                    to="/catalog/8"
                  >
                    {"Установка системы и программ"}
                  </Link>
                </h2>
                <span className="badge bg-info text-dark">{"Онлайн"}</span>
              </div>
              <p className="card-text text-muted">
                {
                  "Чистая установка Windows или Linux, драйверы и перенос файлов."
                }
              </p>
              <p className="fw-bold fs-5 mt-auto mb-3">{"от 1500 руб."}</p>
              <span className="text-primary">{"Подробнее →"}</span>
            </div>
          </div>
        </div>
        <div className="col-12 col-md-6 col-lg-4">
          <div className="card h-100 shadow-sm service-card position-relative">
            <img
              className="card-img-top"
              src={import.meta.env.BASE_URL + "images/ssd.svg"}
              alt="Замена SSD и перенос системы"
              width="640"
              height="400"
            />
            <div className="card-body d-flex flex-column">
              <h2 className="card-title h5 mb-3">
                <Link
                  className="stretched-link text-decoration-none text-dark"
                  to="/catalog/9"
                >
                  {"Замена SSD и перенос системы"}
                </Link>
              </h2>
              <p className="card-text text-muted">
                {
                  "Установим совместимый SSD и перенесём систему с файлами, чтобы компьютер быстрее запускался и открывал программы."
                }
              </p>
              <p className="fw-bold fs-5 mt-auto mb-3">{"от 1800 руб."}</p>
              <span className="text-primary">{"Подробнее →"}</span>
            </div>
          </div>
        </div>
        <div className="col-12 col-md-6 col-lg-4">
          <div className="card h-100 shadow-sm service-card position-relative">
            <img
              className="card-img-top"
              src={import.meta.env.BASE_URL + "images/ram.svg"}
              alt="Установка оперативной памяти"
              width="640"
              height="400"
            />
            <div className="card-body d-flex flex-column">
              <h2 className="card-title h5 mb-3">
                <Link
                  className="stretched-link text-decoration-none text-dark"
                  to="/catalog/10"
                >
                  {"Установка оперативной памяти"}
                </Link>
              </h2>
              <p className="card-text text-muted">
                {
                  "Подберём совместимую память для ПК или ноутбука, установим модули и проверим стабильность работы."
                }
              </p>
              <p className="fw-bold fs-5 mt-auto mb-3">{"от 1200 руб."}</p>
              <span className="text-primary">{"Подробнее →"}</span>
            </div>
          </div>
        </div>
      </div>
      <section
        className="esports-panel rounded p-4 p-lg-5 my-5"
        id="esports"
        aria-labelledby="esports-title"
      >
        <div className="row g-4 align-items-center">
          <div className="col-12 col-lg-8">
            <span className="badge bg-info text-dark mb-3">
              {"Для игроков · скидка до 20%"}
            </span>
            <h2 className="h3" id="esports-title">
              <Link className="text-white" to="/catalog/11">
                {"Компьютер киберспортивного уровня"}
              </Link>
            </h2>
            <p className="lead">
              {
                "Анализ производительности и апгрейд под вашу игру, монитор и бюджет."
              }
            </p>
            <ul className="mb-3">
              <li>{"Замер FPS, просадок и температур в любимой игре."}</li>
              <li>
                {
                  "Поиск узких мест процессора, видеокарты и оперативной памяти."
                }
              </li>
              <li>
                {
                  "Подбор и установка совместимых комплектующих, настройка системы и игры."
                }
              </li>
              <li>
                {"Повторные тесты и отчёт «до / после» с рекомендациями."}
              </li>
            </ul>
            <p className="mb-0 small">
              {
                "Целевую частоту кадров согласуем после диагностики: результат зависит от конфигурации и игры. Комплектующие оплачиваются отдельно, скидка действует только на работы после подтверждения уровня по профилю FACEIT."
              }
            </p>
          </div>
          <div className="col-12 col-lg-4">
            <div className="bg-white text-dark rounded p-4">
              <h3 className="h5">{"Ваш уровень — ваша скидка"}</h3>
              <ul className="list-unstyled mb-3">
                <li>{"Без рейтинга — базовая цена"}</li>
                <li>{"FACEIT 1–3 — скидка 5%"}</li>
                <li>{"FACEIT 4–6 — скидка 10%"}</li>
                <li>{"FACEIT 7–9 — скидка 15%"}</li>
                <li>{"FACEIT 10 — скидка 20%"}</li>
              </ul>
              <p className="fw-bold fs-4 mb-1">{"от 4 000 ₽"}</p>
              <p className="small text-muted">{"Стоимость работ до скидки"}</p>
              <Link className="btn btn-primary w-100" to="/catalog/11">
                {"Подробнее об услуге"}
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
