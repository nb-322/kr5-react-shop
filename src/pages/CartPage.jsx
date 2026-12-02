import { useState } from "react";
import { Link } from "react-router-dom";
import { useShop } from "../context/ShopContext";
import { money } from "../utils/productUtils";
import LoadState from "../components/LoadState";
export default function CartPage() {
  const shop = useShop();
  const [code, setCode] = useState(shop.promo);
  const [message, setMessage] = useState("");
  return (
    <>
      <p className="eyebrow">ТВОЙ ВЫБОР</p>
      <h1>Корзина услуг</h1>
      <p className="lead">
        Предварительный расчёт работ. Детали оплачиваются отдельно;
        окончательную смету согласуем после диагностики.
      </p>
      <LoadState request={shop.request}>
        {!shop.items.length ? (
          <div className="empty">
            <h2>В корзине пока пусто</h2>
            <p>Выберите ремонт или обслуживание для вашей техники.</p>
            <Link className="button" to="/catalog">
              Перейти в каталог
            </Link>
          </div>
        ) : (
          <div className="cart-layout">
            <div>
              {shop.items.map((item) => {
                const p = shop.products.find((p) => p.id === item.id);
                return (
                  <article className="cart-row" key={item.id}>
                    <img src={`${import.meta.env.BASE_URL}${p.image}`} alt="" />
                    <div>
                      <h2>
                        <Link to={`/catalog/${p.id}`}>{p.title}</Link>
                      </h2>
                      <p>от {money(p.price)} / устройство</p>
                      <button
                        className="text-button"
                        onClick={() => shop.remove(p.id)}
                      >
                        Удалить
                      </button>
                    </div>
                    <div className="quantity">
                      <button
                        aria-label={`Уменьшить количество ${p.title}`}
                        onClick={() => shop.quantity(p.id, item.quantity - 1)}
                      >
                        −
                      </button>
                      <span aria-label="Количество">{item.quantity}</span>
                      <button
                        aria-label={`Увеличить количество ${p.title}`}
                        disabled={item.quantity === 99}
                        onClick={() => shop.quantity(p.id, item.quantity + 1)}
                      >
                        +
                      </button>
                    </div>
                    <strong>{money(p.price * item.quantity)}</strong>
                  </article>
                );
              })}
              <button className="secondary" onClick={shop.clear}>
                Очистить корзину
              </button>
            </div>
            <aside className="summary">
              <h2>Ваш заказ</h2>
              <dl>
                <div>
                  <dt>Работы, {shop.count} шт.</dt>
                  <dd>{money(shop.subtotal)}</dd>
                </div>
                <div>
                  <dt>Скидка</dt>
                  <dd>{money(shop.discount)}</dd>
                </div>
              </dl>
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  const valid = code.trim().toUpperCase() === "STUDENT10";
                  shop.setPromo(valid ? "STUDENT10" : "");
                  setMessage(
                    valid
                      ? "Скидка 10% применена."
                      : "Промокод не найден. Скидка снята.",
                  );
                }}
              >
                <label htmlFor="promo">Промокод</label>
                <div className="promo">
                  <input
                    id="promo"
                    value={code}
                    onChange={(e) => setCode(e.target.value)}
                  />
                  <button>Применить</button>
                </div>
                <p role="status">
                  {message || (shop.promo && "Скидка STUDENT10 активна.")}
                </p>
              </form>
              <div className="total">
                <span>Итого от</span>
                <strong>{money(shop.total)}</strong>
              </div>
              <Link className="button" to="/order?cart=1">
                Оформить заявку
              </Link>
              <small>
                STUDENT10 — 10% на работы. Со скидкой FACEIT не суммируется.
              </small>
            </aside>
          </div>
        )}
      </LoadState>
    </>
  );
}
