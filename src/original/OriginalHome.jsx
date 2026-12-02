import { Link } from "react-router-dom";
import RepairTerminal from "../components/RepairTerminal";
export default function OriginalHome() {
  return (
    <main id="main-content">
      <nav aria-label="Хлебные крошки" className="container home-breadcrumbs">
        <ol className="breadcrumb">
          <li className="breadcrumb-item active" aria-current="page">
            {"Главная"}
          </li>
        </ol>
      </nav>
      <section className="container hero-section">
        <div className="row align-items-center g-4">
          <div className="col-12 col-lg-6">
            <p className="eyebrow">{"Ремонт и апгрейд техники"}</p>
            <h1 className="hero-title">
              {"Вернём технику"}
              <br />
              <span>{"в систему."}</span>
            </h1>
            <p className="lead text-muted">
              {
                "\n                    От разбитого экрана до ПК для киберспорта. Находим причину, согласуем стоимость и возвращаем технику в строй.\n                "
              }
            </p>
            <div className="d-grid gap-2 d-sm-flex">
              <Link className="btn btn-primary btn-lg" to="/catalog">
                {"Смотреть услуги"}
              </Link>
              <Link className="btn btn-outline-primary btn-lg" to="/order">
                {"Оставить заявку"}
              </Link>
            </div>
          </div>
          <div className="col-12 col-lg-6">
            <RepairTerminal />
          </div>
        </div>
      </section>
      <section className="container my-5">
        <p className="eyebrow">{"Почему мы"}</p>
        <h2 className="section-title mb-4">
          {"Сложная техника. Понятный сервис."}
        </h2>
        <div className="row g-4">
          <div className="col-12 col-md-4">
            <div className="p-4 border rounded h-100 bg-white">
              <h3 className="h5">{"Диагностика бесплатно"}</h3>
              <p className="mb-0 text-muted">
                {
                  "\n                        Назовём причину поломки и точную стоимость до начала работ.\n                    "
                }
              </p>
            </div>
          </div>
          <div className="col-12 col-md-4">
            <div className="p-4 border rounded h-100 bg-white">
              <h3 className="h5">{"Гарантия 6 месяцев"}</h3>
              <p className="mb-0 text-muted">
                {
                  "\n                        Письменная гарантия на работу и установленные детали.\n                    "
                }
              </p>
            </div>
          </div>
          <div className="col-12 col-md-4">
            <div className="p-4 border rounded h-100 bg-white">
              <h3 className="h5">{"Ремонт за день"}</h3>
              <p className="mb-0 text-muted">
                {
                  "\n                        Большинство работ выполняем в день обращения при наличии детали.\n                    "
                }
              </p>
            </div>
          </div>
        </div>
      </section>
      <section className="container my-5">
        <p className="eyebrow">{"Услуги"}</p>
        <h2 className="section-title mb-4">{"Выберите свою технику."}</h2>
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
      </section>
      <section
        className="container esports-panel rounded p-4 p-lg-5 my-5"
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
      <section className="container my-5" id="faq">
        <p className="eyebrow">{"Частые вопросы"}</p>
        <h2 className="section-title mb-4">{"Разберёмся."}</h2>
        <div className="accordion" id="faqAccordion">
          <div className="accordion-item">
            <h3 className="accordion-header">
              <button
                className="accordion-button"
                type="button"
                data-bs-toggle="collapse"
                data-bs-target="#faqOne"
                aria-expanded="true"
                aria-controls="faqOne"
              >
                {
                  "\n                        Сколько стоит диагностика?\n                    "
                }
              </button>
            </h3>
            <div
              className="accordion-collapse collapse show"
              id="faqOne"
              data-bs-parent="#faqAccordion"
            >
              <div className="accordion-body">
                {
                  "\n                        Диагностика бесплатная. Мастер называет причину поломки и точную сумму до начала работ.\n                    "
                }
              </div>
            </div>
          </div>
          <div className="accordion-item">
            <h3 className="accordion-header">
              <button
                className="accordion-button collapsed"
                type="button"
                data-bs-toggle="collapse"
                data-bs-target="#faqTwo"
                aria-expanded="false"
                aria-controls="faqTwo"
              >
                {
                  "\n                        Какая гарантия на ремонт?\n                    "
                }
              </button>
            </h3>
            <div
              className="accordion-collapse collapse"
              id="faqTwo"
              data-bs-parent="#faqAccordion"
            >
              <div className="accordion-body">
                {
                  "\n                        Шесть месяцев на работу и установленные детали. Гарантийный талон выдаём на руки.\n                    "
                }
              </div>
            </div>
          </div>
          <div className="accordion-item">
            <h3 className="accordion-header">
              <button
                className="accordion-button collapsed"
                type="button"
                data-bs-toggle="collapse"
                data-bs-target="#faqThree"
                aria-expanded="false"
                aria-controls="faqThree"
              >
                {
                  "\n                        Нужно ли везти технику самому?\n                    "
                }
              </button>
            </h3>
            <div
              className="accordion-collapse collapse"
              id="faqThree"
              data-bs-parent="#faqAccordion"
            >
              <div className="accordion-body">
                {
                  "\n                        По Москве бесплатно заберёт курьер, после ремонта привезёт обратно.\n                    "
                }
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
