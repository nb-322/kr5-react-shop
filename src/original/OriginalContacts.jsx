import { Link } from "react-router-dom";

export default function OriginalContacts() {
  return (
    <main
      className="container page-content contacts-page my-5"
      id="main-content"
    >
      <nav aria-label="Хлебные крошки">
        <ol className="breadcrumb">
          <li className="breadcrumb-item">
            <Link to="/">{"Главная"}</Link>
          </li>
          <li className="breadcrumb-item active" aria-current="page">
            {"Контакты"}
          </li>
        </ol>
      </nav>
      <div className="row g-4 align-items-center mb-5">
        <div className="col-12 col-lg-8">
          <p className="eyebrow">{"MR CYBORG/CONNECT"}</p>
          <h1 className="page-title">
            {"На связи"}
            <span className="text-accent">{"."}</span>
          </h1>
          <p className="text-muted contacts-intro">
            {"Звоните, пишите или приносите технику."}
            <br />
            {"Найдём решение — от ремонта до апгрейда."}
          </p>
        </div>
        <div className="col-12 col-lg-4">
          <section className="uptime-card" aria-labelledby="uptime-title">
            <p className="contact-label" id="uptime-title">
              <span className="uptime-dot" aria-hidden="true"></span>
              {"UPTIME / ЧАСЫ РАБОТЫ"}
            </p>
            <p className="uptime-value">
              {"08:00"}
              <span>{"—"}</span>
              {"22:00"}
            </p>
            <p className="small text-muted mb-0">
              {"Ежедневно · московское время"}
            </p>
            <div className="uptime-track" aria-hidden="true">
              <span></span>
            </div>
            <p className="uptime-caption">
              {"14 часов на связи. Каждый день."}
            </p>
          </section>
        </div>
      </div>
      <div className="row g-3 mb-5">
        <div className="col-12 col-lg-6">
          <a className="contact-card" href="tel:+79198998436">
            <span className="contact-label">{"01 / ПОЗВОНИТЬ"}</span>
            <span className="contact-value">
              {"+7 (919) 899-84-36 "}
              <span className="contact-arrow" aria-hidden="true">
                {"↗"}
              </span>
            </span>
            <span className="small text-muted">
              {"Обсудим задачу и подскажем, с чего начать."}
            </span>
          </a>
        </div>
        <div className="col-12 col-lg-6">
          <a className="contact-card" href="mailto:MISTER_CYBORG@yandex.ru">
            <span className="contact-label">{"02 / НАПИСАТЬ"}</span>
            <span className="contact-value contact-email">
              {"MISTER_CYBORG@yandex.ru "}
              <span className="contact-arrow" aria-hidden="true">
                {"↗"}
              </span>
            </span>
            <span className="small text-muted">
              {"Отправьте описание проблемы или файл заявки."}
            </span>
          </a>
        </div>
      </div>
      <section
        className="location-panel"
        id="location"
        aria-labelledby="location-title"
      >
        <div className="row g-0">
          <div className="col-12 col-lg-4">
            <div className="location-info">
              <p className="contact-label">{"03 / ТОЧКА ПОДКЛЮЧЕНИЯ"}</p>
              <h2 className="section-title" id="location-title">
                {"Заходите."}
                <br />
                {"Мы рядом."}
              </h2>
              <address className="location-address">
                {"Москва,"}
                <br />
                {"бульвар Генерала"}
                <br />
                {"Карбышева, 18к3"}
              </address>
              <p className="small text-muted">
                {
                  "Перед визитом можно позвонить: уточним детали и подготовимся к вашей задаче."
                }
              </p>
              <a
                className="btn btn-primary w-100"
                href="https://yandex.ru/maps/?rtext=~55.781312%2C37.474210&rtt=auto"
                target="_blank"
                rel="noopener noreferrer"
              >
                {"Построить маршрут "}
                <span aria-hidden="true">{"↗"}</span>
              </a>
            </div>
          </div>
          <div className="col-12 col-lg-8">
            <div className="contact-map">
              <iframe
                src="https://yandex.ru/map-widget/v1/?ll=37.474210%2C55.781312&z=17&pt=37.474210%2C55.781312%2Cpm2rdm&theme=dark"
                title="Яндекс Карты: Москва, бульвар Генерала Карбышева, 18к3"
                width="800"
                height="480"
                loading="lazy"
                allowFullScreen={true}
              ></iframe>
            </div>
          </div>
        </div>
        <div className="map-caption">
          <span>{"MR CYBORG / МОСКВА"}</span>
          <a
            href="https://yandex.ru/maps/?ll=37.474210%2C55.781312&z=17&pt=37.474210,55.781312,pm2rdm"
            target="_blank"
            rel="noopener noreferrer"
          >
            {"Открыть в Яндекс Картах ↗"}
          </a>
        </div>
      </section>
    </main>
  );
}
