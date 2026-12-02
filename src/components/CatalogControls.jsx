import { categoryNames } from "../utils/productUtils";
export default function CatalogControls({ filters, onChange, onReset }) {
  const field = (name, value) => onChange({ ...filters, [name]: value });
  return (
    <form className="filters" onSubmit={(e) => e.preventDefault()}>
      <label className="search">
        Поиск по названию
        <input
          type="search"
          value={filters.query}
          onChange={(e) => field("query", e.target.value)}
          placeholder="Например, экран"
        />
      </label>
      <label>
        Категория
        <select
          value={filters.category}
          onChange={(e) => field("category", e.target.value)}
        >
          <option value="">Все услуги</option>
          {Object.entries(categoryNames).map(([id, name]) => (
            <option key={id} value={id}>
              {name}
            </option>
          ))}
        </select>
      </label>
      <label>
        Сортировка
        <select
          value={filters.sort}
          onChange={(e) => field("sort", e.target.value)}
        >
          <option value="">По умолчанию</option>
          <option value="price-asc">Сначала дешевле</option>
          <option value="price-desc">Сначала дороже</option>
          <option value="title">По названию А–Я</option>
        </select>
      </label>
      <label>
        Цена от, ₽
        <input
          type="number"
          min="0"
          value={filters.min}
          onChange={(e) => field("min", e.target.value)}
        />
      </label>
      <label>
        Цена до, ₽
        <input
          type="number"
          min="0"
          value={filters.max}
          onChange={(e) => field("max", e.target.value)}
        />
      </label>
      <button type="button" className="secondary" onClick={onReset}>
        Сбросить
      </button>
    </form>
  );
}
