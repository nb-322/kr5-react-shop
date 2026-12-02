import { useEffect, useRef, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { useShop } from "../context/ShopContext";
import { validateOrder } from "../utils/formValidation";
import { money } from "../utils/productUtils";
import { readStorage, writeStorage, removeStorage } from "../utils/storage";
import FormField from "../components/FormField";
import LoadState from "../components/LoadState";
const empty = {
  name: "",
  email: "",
  phone: "",
  product: "",
  comment: "",
  device: "",
  delivery: "Привезу сам",
  rating: "0",
  profile: "",
  consent: false,
};
const draftKey = "mr-cyborg-kr5-order";
function restore() {
  const saved = readStorage(draftKey, {});
  const result = { ...empty };
  for (const key of Object.keys(empty))
    if (key !== "consent" && typeof saved?.[key] === "string")
      result[key] = saved[key];
  return result;
}
export default function OrderPage() {
  const shop = useShop();
  const [params] = useSearchParams();
  const requestedSlug = params.get("service");
  const [values, setValues] = useState(() => ({
    ...restore(),
    ...(params.get("cart") === "1"
      ? { product: "cart" }
      : params.get("product")
        ? { product: params.get("product") }
        : requestedSlug
          ? { product: "" }
          : {}),
  }));
  const [errors, setErrors] = useState({});
  const [attempted, setAttempted] = useState(false);
  const [busy, setBusy] = useState(false);
  const [success, setSuccess] = useState(null);
  const [draftError, setDraftError] = useState(false);
  const timer = useRef();
  useEffect(() => () => clearTimeout(timer.current), []);
  useEffect(() => {
    if (!requestedSlug || !shop.request.data) return;
    const product = shop.products.find((p) => p.slug === requestedSlug);
    if (product)
      setValues((current) => ({ ...current, product: String(product.id) }));
  }, [requestedSlug, shop.request.data]);
  useEffect(() => {
    if (success) return;
    const { consent, ...draft } = values;
    if (Object.entries(draft).every(([key, value]) => value === empty[key])) {
      removeStorage(draftKey);
      return;
    }
    setDraftError(!writeStorage(draftKey, draft));
  }, [values, success]);
  const selected = shop.products.find((p) => String(p.id) === values.product);
  const esports = selected?.slug === "esports";
  const faceitDiscount =
    esports && ["0", "5", "10", "15", "20"].includes(values.rating)
      ? Number(values.rating)
      : 0;
  const estimate =
    values.product === "cart"
      ? shop.total
      : selected
        ? Math.round(selected.price * (1 - faceitDiscount / 100))
        : 0;
  const change = (name, value) => {
    const next = { ...values, [name]: value };
    setValues(next);
    if (attempted) setErrors(validateOrder(next, shop.products, shop.count));
  };
  const props = (name) => ({
    id: name,
    name,
    value: values[name],
    onChange: (event) => change(name, event.target.value),
    "aria-invalid": !!errors[name],
    "aria-describedby": `${name}-error`,
  });
  const reset = () => {
    setValues({ ...empty });
    setErrors({});
    setAttempted(false);
    removeStorage(draftKey);
  };
  const submit = (event) => {
    event.preventDefault();
    if (busy) return;
    setAttempted(true);
    const found = validateOrder(values, shop.products, shop.count);
    setErrors(found);
    if (Object.keys(found).length) {
      event.currentTarget
        .querySelector(`[name="${Object.keys(found)[0]}"]`)
        ?.focus();
      return;
    }
    const cartOrder = values.product === "cart";
    const lines = [
      "MR CYBORG — заявка на ремонт",
      `Имя: ${values.name.trim()}`,
      `E-mail: ${values.email.trim()}`,
      `Телефон: ${values.phone}`,
      `Устройство: ${values.device.trim() || "Не указано"}`,
      `Передача техники: ${values.delivery}`,
      `Задача: ${values.comment.trim() || "Не указана"}`,
    ];
    if (cartOrder) {
      for (const item of shop.items) {
        const product = shop.products.find((p) => p.id === item.id);
        lines.push(
          `${product.title} × ${item.quantity}: от ${money(product.price * item.quantity)}`,
        );
      }
      if (shop.promo)
        lines.push(
          `Промокод: ${shop.promo}. Скидка на работы: ${money(shop.discount)}`,
        );
    } else lines.push(`Услуга: ${selected.title}`);
    if (esports)
      lines.push(
        `Скидка FACEIT: ${faceitDiscount}% (после подтверждения)`,
        `Профиль: ${values.profile || "Не указан"}`,
      );
    lines.push(
      `Предварительный итог: от ${money(estimate)}`,
      "Детали оплачиваются отдельно. Окончательная смета после диагностики.",
    );
    const receipt = lines.join("\n");
    setBusy(true);
    timer.current = setTimeout(() => {
      setSuccess({ name: values.name.trim(), receipt });
      if (cartOrder) shop.clear();
      removeStorage(draftKey);
      reset();
      setBusy(false);
    }, 600);
  };
  const download = () => {
    const url = URL.createObjectURL(
      new Blob(["\ufeff" + success.receipt], {
        type: "text/plain;charset=utf-8",
      }),
    );
    const link = document.createElement("a");
    link.href = url;
    link.download = "mr-cyborg-request.txt";
    document.body.append(link);
    link.click();
    link.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  };
  return (
    <>
      <p className="eyebrow">MR CYBORG / Запись на ремонт</p>
      <h1>Заявка на ремонт</h1>
      <p className="lead">
        Опишите задачу — подготовим заявку с выбранными услугами.
      </p>
      <LoadState request={shop.request}>
        {success ? (
          <div className="success" role="status">
            <h2>Заявка подготовлена</h2>
            <p>
              {success.name}, проверьте заявку и скачайте её для передачи
              сервису. Это учебная имитация; данные не отправлялись на сервер.
            </p>
            <pre className="receipt">{success.receipt}</pre>
            <div className="actions">
              <button onClick={download}>Скачать заявку</button>
              <Link className="button secondary" to="/catalog">
                Все услуги
              </Link>
              <button className="secondary" onClick={() => setSuccess(null)}>
                Новая заявка
              </button>
            </div>
          </div>
        ) : (
          <div className="order-layout">
            <form
              className="order-form"
              noValidate
              onSubmit={submit}
              aria-busy={busy}
            >
              <fieldset disabled={busy}>
                <legend className="sr-only">Контакты и услуги ремонта</legend>
                {attempted && Object.keys(errors).length > 0 && (
                  <p className="error" role="alert">
                    Исправьте ошибки в форме: {Object.keys(errors).length}.
                  </p>
                )}
                <FormField name="name" label="Имя *" error={errors.name}>
                  <input
                    {...props("name")}
                    autoComplete="name"
                    maxLength={100}
                    required
                  />
                </FormField>
                <FormField name="email" label="E-mail *" error={errors.email}>
                  <input
                    {...props("email")}
                    type="email"
                    autoComplete="email"
                    maxLength={200}
                    required
                  />
                </FormField>
                <FormField name="phone" label="Телефон *" error={errors.phone}>
                  <input
                    {...props("phone")}
                    type="tel"
                    autoComplete="tel"
                    placeholder="+7 (999) 123-45-67"
                    maxLength={30}
                    required
                  />
                </FormField>
                <FormField
                  name="product"
                  label="Услуга *"
                  error={errors.product}
                >
                  <select {...props("product")} required>
                    <option value="">Выберите услугу</option>
                    {(shop.count > 0 || values.product === "cart") && (
                      <option value="cart">
                        Все услуги из корзины — от {money(shop.total)}
                      </option>
                    )}
                    {shop.products.map((p) => (
                      <option
                        key={p.id}
                        value={String(p.id)}
                        disabled={!p.isAvailable}
                      >
                        {p.title}
                        {!p.isAvailable ? " (недоступна)" : ""}
                      </option>
                    ))}
                  </select>
                </FormField>
                {esports && (
                  <div className="faceit-fields">
                    <h2 className="h5">Подготовка ПК к киберспорту</h2>
                    <FormField
                      name="rating"
                      label="Уровень FACEIT"
                      error={errors.rating}
                    >
                      <select {...props("rating")}>
                        <option value="0">Без рейтинга — без скидки</option>
                        <option value="5">Уровень 1–3 — скидка 5%</option>
                        <option value="10">Уровень 4–6 — скидка 10%</option>
                        <option value="15">Уровень 7–9 — скидка 15%</option>
                        <option value="20">Уровень 10 — скидка 20%</option>
                      </select>
                    </FormField>
                    <FormField
                      name="profile"
                      label="Профиль FACEIT (для скидки)"
                      error={errors.profile}
                    >
                      <input
                        {...props("profile")}
                        type="url"
                        maxLength={300}
                        placeholder="https://www.faceit.com/en/players/…"
                      />
                    </FormField>
                    <p className="muted small">
                      Скидка на работы после подтверждения уровня. Комплектующие
                      отдельно. С промокодом не суммируется.
                    </p>
                  </div>
                )}
                <FormField name="device" label="Устройство">
                  <input
                    {...props("device")}
                    maxLength={150}
                    placeholder="Например, Lenovo IdeaPad 5"
                  />
                </FormField>
                <FormField name="delivery" label="Как передать технику">
                  <select {...props("delivery")}>
                    <option>Привезу сам</option>
                    <option>Вызвать курьера</option>
                    <option>Выезд мастера</option>
                  </select>
                </FormField>
                <FormField
                  name="comment"
                  label="Описание задачи"
                  error={errors.comment}
                >
                  <textarea {...props("comment")} rows={4} maxLength={1000} />
                </FormField>
                <div className="field">
                  <label className="checkbox">
                    <input
                      id="consent"
                      name="consent"
                      type="checkbox"
                      checked={values.consent}
                      onChange={(event) =>
                        change("consent", event.target.checked)
                      }
                      aria-invalid={!!errors.consent}
                      aria-describedby="consent-error"
                      required
                    />
                    Согласен на обработку данных для подготовки заявки *
                  </label>
                  <small className="error" id="consent-error">
                    {errors.consent}
                  </small>
                </div>
                <div className="actions">
                  <button type="submit">
                    {busy ? "Подготавливаем…" : "Подготовить заявку"}
                  </button>
                  <button type="button" className="secondary" onClick={reset}>
                    Очистить форму
                  </button>
                </div>
              </fieldset>
            </form>
            <aside className="summary">
              <h2>Предварительный расчёт</h2>
              <p>
                {selected?.title ||
                  (values.product === "cart"
                    ? `Корзина: ${shop.count} работ`
                    : "Выберите услугу в форме.")}
              </p>
              {estimate > 0 && (
                <strong className="price" role="status">
                  от {money(estimate)}
                </strong>
              )}
              <p>
                Стоимость и сроки согласуем после диагностики. Детали
                оплачиваются отдельно.
              </p>
              <p className="small muted">
                Черновик сохраняется только в этом браузере, без согласия на
                обработку. После подготовки заявки он удаляется.
              </p>
              {draftError && (
                <p className="error" role="status">
                  Сохранение черновика недоступно.
                </p>
              )}
            </aside>
          </div>
        )}
      </LoadState>
    </>
  );
}
