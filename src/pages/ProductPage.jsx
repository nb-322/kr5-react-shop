import { useCallback } from "react";
import { Link, useParams } from "react-router-dom";
import { getProductById } from "../api/productsApi";
import { useRequest } from "../hooks/useRequest";
import LoadState from "../components/LoadState";
import { servicePages } from "../original/servicePages";
export default function ProductPage() {
  const { productId } = useParams();
  const loader = useCallback(
    (options) => getProductById(productId, options),
    [productId],
  );
  const request = useRequest(loader, productId);
  const Page = request.data && servicePages[request.data.id];
  if (request.loading || request.error)
    return (
      <main id="main-content" className="container page-content my-5">
        <LoadState request={request} />
      </main>
    );
  return Page ? (
    <Page service={request.data} />
  ) : (
    <main id="main-content" className="container page-content my-5">
      <h1>Услуга не найдена</h1>
      <Link to="/catalog">Открыть каталог</Link>
    </main>
  );
}
