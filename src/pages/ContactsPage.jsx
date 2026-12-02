import { Link } from "react-router-dom";
export default function ContactsPage() {
  return (
    <>
      <p className="eyebrow">MR CYBORG / На связи</p>
      <h1>Контакты</h1>
      <p className="lead">
        Расскажите, что случилось с техникой. Подскажем, с чего начать.
      </p>
      <div className="contact-grid">
        <section className="summary">
          <h2>Сервисный центр</h2>
          <address>Москва, бульвар Генерала Карбышева, 18к3</address>
          <p>Ежедневно, 08:00–22:00 · МСК</p>
          <p>
            <a href="tel:+79198998436">+7 (919) 899-84-36</a>
          </p>
          <p>
            <a href="mailto:MISTER_CYBORG@yandex.ru">MISTER_CYBORG@yandex.ru</a>
          </p>
          <a
            className="button secondary"
            href="https://yandex.ru/maps/?rtext=~55.781312%2C37.474210&amp;rtt=auto"
            target="_blank"
            rel="noopener noreferrer"
          >
            Построить маршрут
          </a>
        </section>
        <section className="summary">
          <h2>Передать технику</h2>
          <p>
            Привезите устройство в сервис или выберите курьера в форме заявки.
            Время и условия передачи согласуются отдельно.
          </p>
          <p>Сначала диагностика и согласование сметы, затем ремонт.</p>
          <Link className="button" to="/order">
            Оставить заявку
          </Link>
        </section>
      </div>
    </>
  );
}
