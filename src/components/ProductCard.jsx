import { Link } from "react-router-dom";
import { useShop } from "../context/ShopContext";
import { categoryNames, money } from "../utils/productUtils";
export default function ProductCard({ product: p }) {
  const { add } = useShop();
  return (
    <div className="col-12 col-md-6 col-lg-4">
      <article className="card h-100 shadow-sm service-card position-relative">
        <img
          className="card-img-top"
          src={`${import.meta.env.BASE_URL}${p.image}`}
          alt={p.title}
          width="480"
          height="310"
        />
        <div className="card-body d-flex flex-column">
          <h3 className="card-title h5">
            <Link
              className="text-decoration-none text-dark"
              to={`/catalog/${p.id}`}
            >
              {p.title}
            </Link>
          </h3>
          <p className="card-text text-muted">{p.description}</p>
          <p className="small text-muted">{categoryNames[p.category]}</p>
          <p className="fw-bold fs-5 mt-auto mb-3">от {money(p.price)}</p>
          <div className="d-flex flex-wrap gap-2">
            <Link className="btn btn-outline-primary" to={`/catalog/${p.id}`}>
              Подробнее
            </Link>
            <button
              className="btn btn-primary"
              disabled={!p.isAvailable}
              onClick={() => add(p.id)}
              aria-label={`В корзину: ${p.title}`}
            >
              В корзину
            </button>
          </div>
        </div>
      </article>
    </div>
  );
}
