import { Link } from "react-router-dom";
export default function NotFoundPage() {
  return (
    <div className="empty">
      <p className="eyebrow">404</p>
      <h1>Страница не найдена</h1>
      <p>Проверьте адрес или выберите нужную услугу в каталоге.</p>
      <Link className="button" to="/catalog">
        Открыть каталог
      </Link>
    </div>
  );
}
