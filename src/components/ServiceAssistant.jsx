import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { useShop } from "../context/ShopContext";
import { money } from "../utils/productUtils";
const symptoms = {
  computer: [
    ["Перегрев и шум", "cooling"],
    ["Не запускается", "motherboard"],
    ["Медленно работает", "ssd"],
    ["Нужен апгрейд для игр", "esports"],
    ["Пропали файлы", "data"],
  ],
  phone: [
    ["Разбит экран", "screen"],
    ["Быстро разряжается", "battery"],
    ["Не заряжается", "charging"],
    ["Не работает камера", "camera"],
  ],
};
function restoreChat() {
  try {
    const saved = JSON.parse(sessionStorage.getItem("mr-cyborg-react-chat"));
    return Array.isArray(saved)
      ? saved
          .filter(
            (item) =>
              item &&
              ["user", "bot"].includes(item.role) &&
              typeof item.text === "string",
          )
          .slice(-20)
      : [];
  } catch {
    return [];
  }
}
export default function ServiceAssistant() {
  const { products } = useShop();
  const dialog = useRef();
  const timer = useRef();
  const [device, setDevice] = useState("computer");
  const [symptom, setSymptom] = useState("cooling");
  const [result, setResult] = useState("");
  const [chatOpen, setChatOpen] = useState(false);
  const [messages, setMessages] = useState(restoreChat);
  const [question, setQuestion] = useState("");
  const [typing, setTyping] = useState(false);
  const log = useRef();
  useEffect(() => () => clearTimeout(timer.current), []);
  useEffect(() => {
    try {
      sessionStorage.setItem("mr-cyborg-react-chat", JSON.stringify(messages));
    } catch {
      /* Чат работает в памяти. */
    }
    log.current?.scrollTo(0, log.current.scrollHeight);
  }, [messages, typing]);
  const service = products.find((product) => product.slug === result);
  const send = (event) => {
    event.preventDefault();
    if (!question.trim() || typing) return;
    const text = question.trim();
    setQuestion("");
    setMessages((old) => [...old, { role: "user", text }].slice(-20));
    setTyping(true);
    timer.current = setTimeout(() => {
      const q = text.toLowerCase();
      let answer =
        "Я бот с готовыми ответами. Для точной оценки выберите услугу и оставьте заявку. Диагноз мастер поставит после осмотра.";
      if (q.includes("диагност"))
        answer =
          "Диагностика бесплатная. Стоимость и сроки ремонта согласуем до начала работ.";
      else if (q.includes("гарант"))
        answer =
          "На выполненные работы — 6 месяцев. Условия на детали фиксируем в заказе.";
      else if (/контакт|адрес|телефон/.test(q))
        answer =
          "Москва, бульвар Генерала Карбышева, 18к3. Телефон +7 (919) 899-84-36. Ежедневно 08:00–22:00, МСК.";
      else if (/цен|сто[иь]|руб/.test(q))
        answer =
          "Начальные цены указаны в каталоге. Стоимость деталей отдельно, окончательная смета после диагностики.";
      else if (q.includes("faceit"))
        answer =
          "Для апгрейда ПК есть скидка до 20% на работы после подтверждения профиля FACEIT. Выберите услугу киберспортивного апгрейда в заявке.";
      setMessages((old) => [...old, { role: "bot", text: answer }].slice(-20));
      setTyping(false);
    }, 500);
  };
  return (
    <>
      <div className="assistant-tools">
        <button
          className="tool-button"
          onClick={() => dialog.current.showModal()}
        >
          Подобрать ремонт
        </button>
        <button
          className="tool-button"
          aria-expanded={chatOpen}
          aria-controls="cyborg-chat"
          onClick={() => setChatOpen(!chatOpen)}
        >
          Чат MR CYBORG
        </button>
      </div>
      <dialog
        ref={dialog}
        className="feature-dialog"
        aria-labelledby="picker-title"
        onClick={(event) => {
          if (event.target === dialog.current) {
            const r = dialog.current.getBoundingClientRect();
            if (
              event.clientX < r.left ||
              event.clientX > r.right ||
              event.clientY < r.top ||
              event.clientY > r.bottom
            )
              dialog.current.close();
          }
        }}
      >
        <div className="feature-dialog__heading">
          <h2 id="picker-title">Что случилось с техникой?</h2>
          <button
            className="icon-button"
            aria-label="Закрыть подбор"
            onClick={() => dialog.current.close()}
          >
            ×
          </button>
        </div>
        <p className="muted">
          Подберём услугу по симптому. Это ориентир, окончательный диагноз
          поставит мастер.
        </p>
        <form
          className="picker-form"
          onSubmit={(event) => {
            event.preventDefault();
            setResult(symptom);
          }}
        >
          <label htmlFor="picker-device">Устройство</label>
          <select
            id="picker-device"
            value={device}
            onChange={(event) => {
              setDevice(event.target.value);
              setSymptom(symptoms[event.target.value][0][1]);
              setResult("");
            }}
          >
            <option value="computer">Компьютер или ноутбук</option>
            <option value="phone">Смартфон</option>
          </select>
          <label htmlFor="picker-symptom">Проблема</label>
          <select
            id="picker-symptom"
            value={symptom}
            onChange={(event) => {
              setSymptom(event.target.value);
              setResult("");
            }}
          >
            {symptoms[device].map(([label, slug]) => (
              <option key={slug} value={slug}>
                {label}
              </option>
            ))}
          </select>
          <button>Подобрать услугу</button>
        </form>
        {service && (
          <div className="picker-result" role="status">
            <h3>{service.title}</h3>
            <p>от {money(service.price)}</p>
            <p>{service.description}</p>
            <Link
              className="button"
              to={`/catalog/${service.id}`}
              onClick={() => dialog.current.close()}
            >
              Подробнее об услуге
            </Link>
          </div>
        )}
      </dialog>
      {chatOpen && (
        <section
          id="cyborg-chat"
          className="cyborg-chat"
          aria-labelledby="chat-title"
        >
          <div className="cyborg-chat__header">
            <div>
              <strong id="chat-title">MR CYBORG</strong>
              <small>Бот-консультант · готовые ответы</small>
            </div>
            <button
              className="icon-button"
              aria-label="Закрыть чат"
              onClick={() => setChatOpen(false)}
            >
              ×
            </button>
          </div>
          <div
            className="cyborg-chat__messages"
            role="log"
            aria-live="polite"
            ref={log}
          >
            <p className="cyborg-chat__message">
              Привет! Спроси про диагностику, цены, гарантию, FACEIT или
              контакты.
            </p>
            {messages.map((message, index) => (
              <p
                key={index}
                className={`cyborg-chat__message ${message.role === "user" ? "cyborg-chat__message--user" : ""}`}
              >
                <strong>{message.role === "user" ? "Вы" : "MR CYBORG"}</strong>
                {message.text}
              </p>
            ))}
            {typing && <p role="status">MR CYBORG печатает…</p>}
          </div>
          <form className="cyborg-chat__form" onSubmit={send}>
            <label className="sr-only" htmlFor="chat-question">
              Сообщение консультанту
            </label>
            <input
              id="chat-question"
              value={question}
              onChange={(event) => setQuestion(event.target.value)}
              maxLength={500}
              placeholder="Задай вопрос"
            />
            <button type="submit" disabled={typing}>
              Отправить
            </button>
          </form>
        </section>
      )}
    </>
  );
}
