export default function LoadState({ request, children }) {
  if (request.loading)
    return (
      <div role="status" className="empty">
        <span className="loader" /> Загружаем услуги…
      </div>
    );
  if (request.error)
    return (
      <div className="empty" role="alert">
        <h2>Каталог недоступен</h2>
        <p>{request.error}</p>
        <button onClick={request.retry}>Повторить загрузку</button>
      </div>
    );
  return children;
}
