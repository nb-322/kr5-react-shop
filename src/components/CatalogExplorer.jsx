import ProductCard from "./ProductCard";
import { useState } from "react";
import { Link } from "react-router-dom";
import { useShop } from "../context/ShopContext";
import { selectProducts, categoryNames, money } from "../utils/productUtils";
import CatalogControls from "./CatalogControls";
import LoadState from "./LoadState";
export default function CatalogExplorer() {
  const { products, request, add, count } = useShop();
  const initial = { query: "", category: "", sort: "", min: "", max: "" };
  const [filters, setFilters] = useState(initial);
  const visible = selectProducts(products, filters);
  return (
    <section className="kr5-explorer mt-5">
      <div className="d-flex justify-content-between align-items-center gap-3">
        <h2 className="section-title">Все услуги</h2>
        <Link className="btn btn-outline-primary" to="/cart">
          Корзина ({count})
        </Link>
      </div>
      <CatalogControls
        filters={filters}
        onChange={setFilters}
        onReset={() => setFilters(initial)}
      />
      <LoadState request={request}>
        <p role="status" className="text-muted">
          Найдено {visible.length} из {products.length}
        </p>
        <div className="row g-4">
          {visible.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
        {!visible.length && (
          <div className="alert alert-info">
            <h3 className="h5">Услуги не найдены</h3>
            <button
              className="btn btn-outline-primary"
              onClick={() => setFilters(initial)}
            >
              Показать все услуги
            </button>
          </div>
        )}
      </LoadState>
    </section>
  );
}
