import { useCallback, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { getProductById } from "../api/productsApi";
import { useRequest } from "../hooks/useRequest";
import { useShop } from "../context/ShopContext";
import { categoryNames, money } from "../utils/productUtils";
import LoadState from "../components/LoadState";
export default function ProductPage() {
  const { productId } = useParams();
  const loader = useCallback(
    (options) => getProductById(productId, options),
    [productId],
  );
  const request = useRequest(loader, productId);
  const { add, request: catalogRequest } = useShop();
  const [tab, setTab] = useState("includes");
  const p = request.data;
  const tabs = { includes: "Что входит", terms: "Сроки", warranty: "Гарантия" };
  return (
    <>
      <Link to="/catalog">Вернуться в каталог</Link>
      <LoadState request={request}>
        {p ? (
          <>
            <section className="product-detail">
              <div className="product-detail__image">
                <img
                  src={`${import.meta.env.BASE_URL}${p.image}`}
                  alt={p.title}
                />
              </div>
              <div>
                <p className="eyebrow">{categoryNames[p.category]}</p>
                <h1>{p.title}</h1>
                <p className="lead">{p.description}</p>
                <p className={p.isAvailable ? "available" : "muted"}>
                  {p.isAvailable
                    ? "Доступна для записи"
                    : "Временно недоступна"}
                </p>
                <dl>
                  <div>
                    <dt>Срок</dt>
                    <dd>{p.duration}</dd>
                  </div>
                  <div>
                    <dt>Передача техники</dt>
                    <dd>В сервисе или курьером</dd>
                  </div>
                </dl>
                <strong className="price">от {money(p.price)}</strong>
                <div className="actions">
                  <button
                    disabled={
                      !p.isAvailable ||
                      catalogRequest.loading ||
                      !!catalogRequest.error
                    }
                    onClick={() => add(p.id)}
                  >
                    В корзину
                  </button>
                  {p.isAvailable && (
                    <Link
                      className="button secondary"
                      to={`/order?service=${p.slug}`}
                    >
                      Оставить заявку
                    </Link>
                  )}
                </div>
                <p className="muted small mt-3">
                  Точную стоимость согласуем после диагностики до начала работ.
                </p>
              </div>
            </section>
            <section className="service-tabs">
              <div className="actions" aria-label="Информация об услуге">
                {Object.entries(tabs).map(([id, title]) => (
                  <button
                    key={id}
                    className={tab === id ? "" : "secondary"}
                    aria-pressed={tab === id}
                    onClick={() => setTab(id)}
                  >
                    {title}
                  </button>
                ))}
              </div>
              <div className="tab-panel" role="region" aria-label={tabs[tab]}>
                {tab === "includes" ? (
                  <ul>
                    {p.includes.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                ) : (
                  <p>{p[tab]}</p>
                )}
              </div>
            </section>
          </>
        ) : (
          <div className="empty">
            <h1>Услуга не найдена</h1>
            <p>Проверьте ссылку или выберите услугу в каталоге.</p>
            <Link to="/catalog">Открыть каталог</Link>
          </div>
        )}
      </LoadState>
    </>
  );
}
