import { Link } from "react-router-dom";
import { useShop } from "../context/ShopContext";
import LoadState from "../components/LoadState";
import ProductList from "../components/ProductList";
import RepairTerminal from "../components/RepairTerminal";
export default function HomePage() {
  const { products, request } = useShop();
  return (
    <>
      <section className="hero-section">
        <div className="row align-items-center g-4">
          <div className="col-12 col-lg-6">
            <p className="eyebrow">Ремонт и апгрейд техники</p>
            <h1 className="hero-title">
              Вернём технику
              <br />
              <span>в систему.</span>
            </h1>
            <p className="lead text-muted">
              От разбитого экрана до ПК для киберспорта. Находим причину,
              согласуем стоимость и возвращаем технику в строй.
            </p>
            <div className="actions">
              <Link className="button" to="/catalog">
                Смотреть услуги
              </Link>
              <Link className="button secondary" to="/order">
                Оставить заявку
              </Link>
            </div>
          </div>
          <div className="col-12 col-lg-6">
            <RepairTerminal />
          </div>
        </div>
      </section>
      <section>
        <p className="eyebrow">Почему мы</p>
        <h2 className="section-title mb-4">
          Сложная техника. Понятный сервис.
        </h2>
        <div className="benefits">
          <div>
            <h3>Диагностика бесплатно</h3>
            <p>Назовём причину поломки и точную стоимость до начала работ.</p>
          </div>
          <div>
            <h3>Гарантия 6 месяцев</h3>
            <p>Условия на работы и детали фиксируем в заказе.</p>
          </div>
          <div>
            <h3>Ремонт за день</h3>
            <p>Большинство работ — в день обращения при наличии детали.</p>
          </div>
        </div>
      </section>
      <section>
        <div className="section-heading">
          <div>
            <p className="eyebrow">С чего начать</p>
            <h2 className="section-title">Частые услуги</h2>
          </div>
          <Link to="/catalog">Все услуги</Link>
        </div>
        <LoadState request={request}>
          <ProductList
            products={products.filter((p) =>
              ["screen", "cooling", "ssd"].includes(p.slug),
            )}
          />
          {!products.length && <p className="empty">Услуги скоро появятся.</p>}
        </LoadState>
      </section>
      <section className="esports-panel rounded p-4 p-lg-5">
        <p className="eyebrow">Для игроков</p>
        <h2 className="section-title">Компьютер киберспортивного уровня</h2>
        <p className="lead">
          Замер FPS и температур, поиск узких мест и апгрейд под вашу игру,
          монитор и бюджет.
        </p>
        <p>
          FACEIT 1–3 — скидка 5%, 4–6 — 10%, 7–9 — 15%, 10 — 20% на работы после
          подтверждения профиля. Комплектующие отдельно.
        </p>
        <Link className="button" to="/order?service=esports">
          Рассчитать заявку
        </Link>
      </section>
      <section>
        <h2 className="section-title mb-4">Частые вопросы</h2>
        {[
          [
            "Сколько стоит диагностика?",
            "Диагностика бесплатная. Стоимость ремонта согласуем до начала работ.",
          ],
          [
            "Можно ли привезти свою деталь?",
            "Укажите это в заявке: мастер проверит совместимость и согласует условия.",
          ],
          [
            "Как передать технику?",
            "Привезите устройство в сервис или выберите курьера в форме заявки.",
          ],
        ].map(([q, a]) => (
          <details className="faq" key={q}>
            <summary>{q}</summary>
            <p>{a}</p>
          </details>
        ))}
      </section>
    </>
  );
}
