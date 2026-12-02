import { useSearchParams } from "react-router-dom";
import { useShop } from "../context/ShopContext";
import { selectProducts, categoryNames } from "../utils/productUtils";
import CatalogControls from "../components/CatalogControls";
import ProductList from "../components/ProductList";
import LoadState from "../components/LoadState";
export default function CatalogPage() {
  const { products, request } = useShop();
  const [params, setParams] = useSearchParams();
  const filters = {
    query: params.get("query") || "",
    category: categoryNames[params.get("category")]
      ? params.get("category")
      : "",
    sort: params.get("sort") || "",
    min: params.get("min") || "",
    max: params.get("max") || "",
  };
  const visible = selectProducts(products, filters);
  const change = (next) =>
    setParams(
      Object.fromEntries(
        Object.entries(next).filter(([, value]) => value !== ""),
      ),
      { replace: true },
    );
  return (
    <>
      <p className="eyebrow">MR CYBORG / Услуги</p>
      <h1>Каталог услуг</h1>
      <p className="lead">
        Ремонт смартфонов, обслуживание и апгрейд компьютеров.
      </p>
      <CatalogControls
        filters={filters}
        onChange={change}
        onReset={() => setParams({})}
      />
      <LoadState request={request}>
        <p role="status" className="result-count">
          Найдено {visible.length} из {products.length}
        </p>
        {visible.length ? (
          <ProductList products={visible} />
        ) : (
          <div className="empty">
            <h2>Услуги не найдены</h2>
            <p>Измените запрос или сбросьте фильтры.</p>
            <button onClick={() => setParams({})}>Показать все услуги</button>
          </div>
        )}
      </LoadState>
      <p className="muted mt-4">
        Цены на работы указаны «от». Окончательная смета и стоимость деталей
        согласуются после диагностики.
      </p>
    </>
  );
}
