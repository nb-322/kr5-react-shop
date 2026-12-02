export const categoryNames = {
  phone: "Телефонные услуги",
  computer: "Компьютерные услуги",
};
export const money = (value) =>
  new Intl.NumberFormat("ru-RU", {
    style: "currency",
    currency: "RUB",
    maximumFractionDigits: 0,
  }).format(value);
export function selectProducts(
  products,
  { query = "", category = "", sort = "", min = "", max = "" },
) {
  const result = products.filter(
    (p) =>
      p.title
        .toLocaleLowerCase("ru")
        .includes(query.trim().toLocaleLowerCase("ru")) &&
      (!category || p.category === category) &&
      (min === "" || p.price >= Number(min)) &&
      (max === "" || p.price <= Number(max)),
  );
  return result.sort(
    sort === "price-asc"
      ? (a, b) => a.price - b.price
      : sort === "price-desc"
        ? (a, b) => b.price - a.price
        : sort === "title"
          ? (a, b) => a.title.localeCompare(b.title, "ru")
          : () => 0,
  );
}
