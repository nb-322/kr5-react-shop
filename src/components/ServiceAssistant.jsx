import { createContext, useContext, useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { useShop } from "../context/ShopContext";
import { money } from "../utils/productUtils";
import { getBotReply } from "../utils/botReplies";
const ToolsContext = createContext(null);
const symptoms = {
  computer: [
    ["cooling", "Греется, шумит или выключается"],
    ["ssd", "Медленно запускается и открывает файлы"],
    ["ram", "Не хватает памяти при работе"],
    ["motherboard", "Не включается"],
    ["software", "Ошибки системы или программ"],
    ["data", "Пропали важные файлы"],
    ["esports", "Хочу больше FPS в играх"],
  ],
  phone: [
    ["screen", "Разбит экран или не работает сенсор"],
    ["battery", "Быстро разряжается"],
    ["charging", "Не заряжается или отходит кабель"],
    ["camera", "Камера не работает или не фокусируется"],
    ["data", "Нужно восстановить файлы"],
  ],
};
export function ServiceTools() {
  const tools = useContext(ToolsContext);
  return (
    <div className="site-tools" aria-label="Инструменты сервиса">
      <button
        className="tool-button site-tools__search"
        type="button"
        aria-haspopup="dialog"
        onClick={tools.search}
      >
        <span aria-hidden="true">⌕</span> Поиск по сайту <kbd>Ctrl K</kbd>
      </button>
      <button
        className="tool-button"
        type="button"
        aria-haspopup="dialog"
        onClick={tools.picker}
      >
        ✧ Подобрать ремонт
      </button>
      <button
        className="tool-button"
        type="button"
        aria-pressed={tools.theme === "dark"}
        onClick={tools.toggleTheme}
      >
        {tools.theme === "dark" ? "☀ Светлая тема" : "☾ Тёмная тема"}
      </button>
    </div>
  );
}
function readChat() {
  try {
    const data = JSON.parse(sessionStorage.getItem("mr-cyborg-chat-history"));
    if (Array.isArray(data))
      return data
        .filter(
          (item) =>
            item &&
            ["bot", "user"].includes(item.role) &&
            typeof item.text === "string",
        )
        .slice(-40);
  } catch {}
  return [
    {
      role: "bot",
      text: "Привет! Я MR CYBORG, бот-консультант сервиса. Помогу узнать цены, условия ремонта и найти нужную услугу. Опиши поломку или нажми «Подобрать ремонт» в меню.",
    },
  ];
}
export default function ServiceAssistant({ children }) {
  const { products } = useShop();
  const search = useRef();
  const picker = useRef();
  const [theme, setTheme] = useState(() => {
    try {
      return localStorage.getItem("mr-cyborg-theme") === "light"
        ? "light"
        : "dark";
    } catch {
      return "dark";
    }
  });
  const [query, setQuery] = useState("");
  const [device, setDevice] = useState("computer");
  const [symptom, setSymptom] = useState("cooling");
  const [result, setResult] = useState("");
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState(readChat);
  const [input, setInput] = useState("");
  const [typing, setTyping] = useState(false);
  const timer = useRef();
  const log = useRef();
  const chatInput = useRef();
  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    document.body.dataset.bsTheme = theme;
    try {
      localStorage.setItem("mr-cyborg-theme", theme);
    } catch {}
  }, [theme]);
  useEffect(() => {
    const key = (event) => {
      if ((event.ctrlKey || event.metaKey) && event.code === "KeyK") {
        event.preventDefault();
        if (!document.querySelector("dialog[open]")) search.current.showModal();
      }
    };
    document.addEventListener("keydown", key);
    return () => document.removeEventListener("keydown", key);
  }, []);
  useEffect(() => () => clearTimeout(timer.current), []);
  useEffect(() => {
    try {
      sessionStorage.setItem(
        "mr-cyborg-chat-history",
        JSON.stringify(messages),
      );
    } catch {}
    log.current?.scrollTo(0, log.current.scrollHeight);
  }, [messages, typing]);
  useEffect(() => {
    if (open) chatInput.current?.focus();
  }, [open]);
  const send = (text) => {
    if (typing || !text.trim()) return;
    setMessages((old) =>
      [...old, { role: "user", text: text.trim() }].slice(-40),
    );
    setInput("");
    setTyping(true);
    timer.current = setTimeout(() => {
      setMessages((old) =>
        [...old, { role: "bot", text: getBotReply(text, products) }].slice(-40),
      );
      setTyping(false);
    }, 900);
  };
  const normalize = (value) => value.toLowerCase().replaceAll("ё", "е").trim();
  const words = normalize(query).split(/\s+/).filter(Boolean);
  const pages = [
    {
      title: "Главная",
      description: "сервис ремонт техника",
      to: "/",
      detail: "О сервисе MR CYBORG",
    },
    {
      title: "Компьютерные услуги",
      description: "ноутбук пк компьютер",
      to: "/computer-services",
      detail: "Ремонт и апгрейд ПК",
    },
    {
      title: "Телефонные услуги",
      description: "смартфон телефон iphone samsung",
      to: "/phone-services",
      detail: "Ремонт смартфонов",
    },
    {
      title: "Заявка на ремонт",
      description: "заказ заявка записаться курьер",
      to: "/order",
      detail: "Выбрать услугу и заполнить заявку",
    },
    {
      title: "Контакты",
      description: "адрес телефон почта время работы москва маршрут",
      to: "/contacts",
      detail: "Ежедневно 08:00–22:00 · МСК",
    },
  ];
  const found = [
    ...products.map((p) => ({
      ...p,
      to: `/catalog/${p.id}`,
      detail: `от ${money(p.price)}`,
    })),
    ...pages,
  ].filter((p) =>
    words.every((word) =>
      normalize(`${p.title} ${p.description}`).includes(word),
    ),
  );
  const service = products.find((p) => p.slug === result);
  const closeOutside = (event) => {
    if (event.target !== event.currentTarget) return;
    const rect = event.currentTarget.getBoundingClientRect();
    if (
      event.clientX < rect.left ||
      event.clientX > rect.right ||
      event.clientY < rect.top ||
      event.clientY > rect.bottom
    )
      event.currentTarget.close();
  };
  return (
    <ToolsContext.Provider
      value={{
        search: () => search.current.showModal(),
        picker: () => picker.current.showModal(),
        theme,
        toggleTheme: () => {
          const change = () => setTheme(theme === "dark" ? "light" : "dark");
          if (
            document.startViewTransition &&
            !matchMedia("(prefers-reduced-motion: reduce)").matches
          )
            document.startViewTransition(change);
          else change();
        },
      }}
    >
      {children}
      <dialog
        className="feature-dialog"
        ref={search}
        aria-labelledby="search-title"
        onClick={closeOutside}
      >
        <div className="feature-dialog__heading">
          <h2 id="search-title">Поиск по MR CYBORG</h2>
          <button
            className="icon-button"
            type="button"
            aria-label="Закрыть поиск"
            onClick={() => search.current.close()}
          >
            ×
          </button>
        </div>
        <label className="field-label" htmlFor="site-search">
          Услуга, раздел или вопрос
        </label>
        <input
          id="site-search"
          className="feature-input"
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Например, перегрев или замена экрана"
          autoComplete="off"
          maxLength={100}
        />
        <p className="feature-muted" role="status">
          {words.length
            ? found.length
              ? `Найдено: ${found.length}`
              : "Ничего не найдено. Попробуй «экран», «перегрев» или «контакты»."
            : "Услуги и разделы сайта"}
        </p>
        <ul className="search-results">
          {found.map((p) => (
            <li key={p.to}>
              <Link to={p.to} onClick={() => search.current.close()}>
                <strong>{p.title}</strong>
                <span>{p.detail}</span>
              </Link>
            </li>
          ))}
        </ul>
      </dialog>
      <dialog
        className="feature-dialog"
        ref={picker}
        aria-labelledby="picker-title"
        onClick={closeOutside}
      >
        <div className="feature-dialog__heading">
          <div>
            <span className="eyebrow">ЛАБОРАТОРИЯ MR CYBORG</span>
            <h2 id="picker-title">Что случилось с техникой?</h2>
          </div>
          <button
            className="icon-button"
            type="button"
            aria-label="Закрыть подбор"
            onClick={() => picker.current.close()}
          >
            ×
          </button>
        </div>
        <p className="feature-muted">
          Расскажи о симптоме — подскажем, с какой услуги начать. Точную причину
          определит мастер на бесплатной диагностике.
        </p>
        <form
          className="picker-form"
          onSubmit={(e) => {
            e.preventDefault();
            setResult(symptom);
          }}
        >
          <label className="field-label" htmlFor="picker-device">
            Твоё устройство
          </label>
          <select
            className="feature-input"
            id="picker-device"
            value={device}
            onChange={(e) => {
              setDevice(e.target.value);
              setSymptom(symptoms[e.target.value][0][0]);
              setResult("");
            }}
          >
            <option value="computer">Компьютер или ноутбук</option>
            <option value="phone">Смартфон</option>
          </select>
          <label className="field-label" htmlFor="picker-symptom">
            Что случилось?
          </label>
          <select
            className="feature-input"
            id="picker-symptom"
            value={symptom}
            onChange={(e) => {
              setSymptom(e.target.value);
              setResult("");
            }}
          >
            {symptoms[device].map(([id, label]) => (
              <option key={id} value={id}>
                {label}
              </option>
            ))}
          </select>
          <button className="button button--primary" type="submit">
            Запустить анализ →
          </button>
        </form>
        {service && (
          <div className="picker-result result-ready" role="status">
            <span className="eyebrow">АНАЛИЗ ЗАВЕРШЁН</span>
            <h3>{service.title}</h3>
            <p>{service.description}</p>
            <p>
              Работы от {money(service.price)}. Итоговую стоимость согласуем
              после диагностики.
            </p>
            <Link
              className="picker-result__item"
              to={`/catalog/${service.id}`}
              onClick={() => picker.current.close()}
            >
              Что входит в услугу ↗
            </Link>
            <Link
              className="btn btn-primary"
              to={`/order?service=${service.slug}`}
              onClick={() => picker.current.close()}
            >
              Оставить заявку →
            </Link>
          </div>
        )}
      </dialog>
      <button
        className="chat-launcher"
        type="button"
        aria-expanded={open}
        aria-controls="cyborg-chat"
        onClick={() => setOpen(!open)}
      >
        <span className="chat-launcher__icon" aria-hidden="true">
          ▣
        </span>
        <span>
          MR CYBORG<small>Спросить консультанта</small>
        </span>
      </button>
      <section
        className="cyborg-chat"
        id="cyborg-chat"
        aria-labelledby="chat-title"
        hidden={!open}
        onKeyDown={(e) => {
          if (e.key === "Escape") setOpen(false);
        }}
      >
        <div className="cyborg-chat__header">
          <div>
            <strong id="chat-title">▣ MR CYBORG</strong>
            <small>Бот-консультант · ответы автоматически</small>
          </div>
          <button
            className="icon-button"
            type="button"
            aria-label="Закрыть чат"
            onClick={() => setOpen(false)}
          >
            ×
          </button>
        </div>
        <div
          className="cyborg-chat__messages"
          ref={log}
          role="log"
          aria-live="polite"
          aria-relevant="additions"
        >
          {messages.map((m, i) => (
            <p
              key={i}
              className={`cyborg-chat__message cyborg-chat__message--${m.role}`}
            >
              <strong>{m.role === "bot" ? "MR CYBORG" : "Вы"}</strong>
              {m.text}
            </p>
          ))}
        </div>
        <p className="cyborg-chat__typing" role="status" hidden={!typing}>
          MR CYBORG печатает…
        </p>
        <div className="cyborg-chat__suggestions">
          {["Диагностика", "Сколько стоит ремонт?", "Как оставить заявку?"].map(
            (q, i) => (
              <button
                type="button"
                key={q}
                disabled={typing}
                onClick={() => send(q)}
              >
                {["Диагностика", "Цены", "Заявка"][i]}
              </button>
            ),
          )}
        </div>
        <form
          className="cyborg-chat__form"
          onSubmit={(e) => {
            e.preventDefault();
            send(input);
          }}
        >
          <label className="visually-hidden" htmlFor="chat-input">
            Сообщение консультанту
          </label>
          <input
            ref={chatInput}
            className="feature-input"
            id="chat-input"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Напиши свой вопрос…"
            maxLength={500}
            autoComplete="off"
            required
          />
          <button
            className="button button--primary"
            type="submit"
            disabled={typing}
            aria-label="Отправить сообщение"
          >
            ➜
          </button>
        </form>
      </section>
    </ToolsContext.Provider>
  );
}
