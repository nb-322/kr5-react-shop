import { Link } from "react-router-dom";
import { money } from "../utils/productUtils";
export default function OriginalOrder({
  values,
  errors,
  props,
  change,
  esports,
  estimate,
  busy,
  success,
  submit,
  reset,
}) {
  return (
    <main className="container page-content my-5" id="main-content">
      <nav aria-label="Хлебные крошки">
        <ol className="breadcrumb">
          <li className="breadcrumb-item">
            <Link to="/">{"Главная"}</Link>
          </li>
          <li className="breadcrumb-item active" aria-current="page">
            {"Заявка на ремонт"}
          </li>
        </ol>
      </nav>
      <div className="row justify-content-center">
        <div className="col-12 col-lg-8">
          <div className="card shadow-sm">
            <div className="card-header bg-primary text-white">
              <h1 className="h4 mb-0">{"Заявка на ремонт"}</h1>
            </div>
            <div className="card-body">
              <div className="alert alert-info" role="alert">
                {
                  "\n                        Опишите задачу — подготовим файл заявки с выбранной услугой. Поля со звёздочкой обязательные.\n                    "
                }
              </div>
              <div
                className="alert alert-success"
                role="alert"
                id="orderAlert"
                hidden={!success}
              >
                {
                  "\n                        Файл заявки подготовлен. Передайте его сервису для согласования работ.\n                    "
                }
              </div>
              <form
                className="row g-3 needs-validation js-form"
                id="orderForm"
                noValidate={true}
                onSubmit={submit}
                onReset={(event) => {
                  event.preventDefault();
                  reset();
                }}
                aria-busy={busy}
              >
                <div className="col-12 col-md-6">
                  <label className="form-label" htmlFor="order-name">
                    {"Имя *"}
                  </label>
                  <input
                    className="form-control"
                    id="order-name"
                    name="name"
                    type="text"
                    minLength="2"
                    autoComplete="name"
                    required={true}
                    {...props("name")}
                    disabled={busy}
                  />
                  <div
                    className="invalid-feedback"
                    id="order-name-error"
                    style={{ display: errors.name ? "block" : "none" }}
                  >
                    {errors.name}
                  </div>
                </div>
                <div className="col-12 col-md-6">
                  <label className="form-label" htmlFor="order-email">
                    {"E-mail *"}
                  </label>
                  <input
                    className="form-control"
                    id="order-email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    placeholder="example@mail.ru"
                    required={true}
                    {...props("email")}
                    disabled={busy}
                  />
                  <div
                    className="invalid-feedback"
                    id="order-email-error"
                    style={{ display: errors.email ? "block" : "none" }}
                  >
                    {errors.email}
                  </div>
                </div>
                <div className="col-12 col-md-6">
                  <label className="form-label" htmlFor="order-phone">
                    {"Телефон *"}
                  </label>
                  <div className="input-group">
                    <span className="input-group-text">{"+7"}</span>
                    <input
                      className="form-control"
                      id="order-phone"
                      name="phone"
                      maxLength="20"
                      type="tel"
                      autoComplete="tel-national"
                      inputMode="tel"
                      placeholder="900 000-00-00"
                      required={true}
                      {...props("phone")}
                      disabled={busy}
                    />
                    <div
                      className="invalid-feedback"
                      id="order-phone-error"
                      style={{ display: errors.phone ? "block" : "none" }}
                    >
                      {errors.phone}
                    </div>
                  </div>
                </div>
                <div className="col-12 col-md-6">
                  <label className="form-label" htmlFor="order-service">
                    {"Услуга *"}
                  </label>
                  <select
                    className="form-select"
                    id="order-service"
                    name="product"
                    required={true}
                    {...props("product")}
                    disabled={busy}
                  >
                    <option value="">{"Выберите услугу"}</option>
                    <optgroup label="Компьютерные услуги">
                      <option value="5">{"Чистка и замена термопасты"}</option>
                      <option value="6">{"Восстановление данных"}</option>
                      <option value="7">{"Ремонт материнской платы"}</option>
                      <option value="8">
                        {"Установка системы и программ"}
                      </option>
                      <option value="11">
                        {"Анализ и апгрейд ПК для киберспорта"}
                      </option>
                      <option value="9">
                        {"Замена SSD и перенос системы"}
                      </option>
                      <option value="10">
                        {"Установка оперативной памяти"}
                      </option>
                    </optgroup>
                    <optgroup label="Телефонные услуги">
                      <option value="1">{"Замена экрана смартфона"}</option>
                      <option value="2">{"Замена аккумулятора"}</option>
                      <option value="3">{"Ремонт разъёма зарядки"}</option>
                      <option value="4">{"Замена камеры смартфона"}</option>
                    </optgroup>
                    <option value="cart">{"Все услуги из корзины"}</option>
                  </select>
                  <div
                    className="invalid-feedback"
                    id="order-service-error"
                    style={{ display: errors.product ? "block" : "none" }}
                  >
                    {errors.product}
                  </div>
                </div>
                <div className="col-12" id="esports-fields" hidden={!esports}>
                  <fieldset className="border rounded p-3">
                    <legend className="float-none w-auto px-2 fs-6">
                      {"Подготовка ПК к киберспорту"}
                    </legend>
                    <p className="small text-muted">
                      {
                        "Проверим FPS и температуры, подберём апгрейд и сравним результаты до и после настройки."
                      }
                    </p>
                    <label className="form-label" htmlFor="order-rating">
                      {"Уровень FACEIT"}
                    </label>
                    <select
                      className="form-select mb-3"
                      id="order-rating"
                      name="rating"
                      aria-describedby="esports-estimate esports-terms"
                      {...props("rating")}
                      disabled={busy || !esports}
                    >
                      <option value="0">{"Без рейтинга — без скидки"}</option>
                      <option value="5">{"Уровень 1–3 — скидка 5%"}</option>
                      <option value="10">{"Уровень 4–6 — скидка 10%"}</option>
                      <option value="15">{"Уровень 7–9 — скидка 15%"}</option>
                      <option value="20">{"Уровень 10 — скидка 20%"}</option>
                    </select>
                    <label className="form-label" htmlFor="order-profile">
                      {"Ссылка на профиль FACEIT"}
                    </label>
                    <div className="mb-3">
                      <input
                        className="form-control"
                        id="order-profile"
                        name="profile"
                        type="url"
                        placeholder="https://www.faceit.com/en/players/…"
                        {...props("profile")}
                        disabled={busy || !esports}
                      />
                      <div
                        className="invalid-feedback"
                        id="order-profile-error"
                        style={{ display: errors.profile ? "block" : "none" }}
                      >
                        {errors.profile}
                      </div>
                    </div>
                    <p
                      className="fw-bold mb-2"
                      id="esports-estimate"
                      role="status"
                      aria-live="polite"
                    >{`Работы от ${money(estimate)} · скидка ${values.rating}%`}</p>
                    <p className="small text-muted mb-0" id="esports-terms">
                      {
                        "Предварительный расчёт. Скидка на работы предоставляется после подтверждения уровня по профилю. Комплектующие оплачиваются отдельно; итоговую смету согласуем после диагностики."
                      }
                    </p>
                  </fieldset>
                </div>
                <div className="col-12 col-md-6">
                  <label className="form-label" htmlFor="order-device">
                    {"Устройство"}
                  </label>
                  <input
                    className="form-control"
                    id="order-device"
                    name="device"
                    type="text"
                    placeholder="например, Lenovo IdeaPad 5"
                    {...props("device")}
                    disabled={busy}
                  />
                </div>
                <div className="col-12 col-md-6">
                  <label className="form-label" htmlFor="order-delivery">
                    {"Как передать технику"}
                  </label>
                  <select
                    className="form-select"
                    id="order-delivery"
                    name="delivery"
                    {...props("delivery")}
                    disabled={busy}
                  >
                    <option>{"Привезу сам"}</option>
                    <option>{"Вызвать курьера"}</option>
                    <option>{"Выезд мастера"}</option>
                  </select>
                </div>
                <div className="col-12">
                  <label className="form-label" htmlFor="order-comment">
                    {"Описание задачи"}
                  </label>
                  <textarea
                    className="form-control"
                    id="order-comment"
                    name="comment"
                    rows="4"
                    placeholder="Опишите поломку или укажите игру, желаемый FPS, конфигурацию ПК и бюджет на апгрейд"
                    {...props("comment")}
                    disabled={busy}
                  ></textarea>
                </div>
                <div className="col-12">
                  <div className="form-check">
                    <input
                      className="form-check-input"
                      id="order-agree"
                      name="consent"
                      type="checkbox"
                      required={true}
                      checked={values.consent}
                      onChange={(event) =>
                        change("consent", event.target.checked)
                      }
                      disabled={busy}
                    />
                    <label className="form-check-label" htmlFor="order-agree">
                      {"Я согласен на обработку данных *"}
                    </label>
                    <div
                      className="invalid-feedback"
                      id="order-agree-error"
                      style={{ display: errors.consent ? "block" : "none" }}
                    >
                      {errors.consent}
                    </div>
                  </div>
                </div>
                <div className="col-12 d-grid gap-2 d-sm-flex">
                  <button
                    disabled={busy}
                    className="btn btn-primary btn-lg"
                    type="submit"
                  >
                    {"Скачать заявку"}
                  </button>
                  <button
                    disabled={busy}
                    className="btn btn-outline-secondary btn-lg"
                    type="reset"
                  >
                    {"Очистить"}
                  </button>
                </div>
              </form>
              <p className="small text-muted mt-3 mb-0">
                {
                  "Файл скачивается на ваше устройство. Онлайн-отправка в сервис пока недоступна."
                }
              </p>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
