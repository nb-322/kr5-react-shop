import { Link } from "react-router-dom";
import { useShop } from "../context/ShopContext";
import { categoryNames, money } from "../utils/productUtils";
export default function ProductCard({ product }) {
  const { add } = useShop();
  return (
    <article className="product-card">
      <Link
        to={`/catalog/${product.id}`}
        className="product-card__image"
        aria-label={product.title}
      >
        {product.badge && <span className="badge">{product.badge}</span>}
        <img
          src={`${import.meta.env.BASE_URL}${product.image}`}
          alt=""
          loading="lazy"
        />
      </Link>
      <div className="product-card__body">
        <small>{categoryNames[product.category] || product.category}</small>
        <h2>
          <Link to={`/catalog/${product.id}`}>{product.title}</Link>
        </h2>
        <p>{product.description}</p>
        <span className={product.isAvailable ? "available" : "muted"}>
          {product.isAvailable ? "Доступна для записи" : "Временно недоступна"}
        </span>
        <div className="product-card__bottom">
          <strong>от {money(product.price)}</strong>
          <button
            disabled={!product.isAvailable}
            onClick={() => add(product.id)}
            aria-label={`В корзину: ${product.title}`}
          >
            В корзину
          </button>
        </div>
        <Link className="details" to={`/catalog/${product.id}`}>
          Подробнее
        </Link>
      </div>
    </article>
  );
}
