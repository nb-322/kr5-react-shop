// Компоненты не знают, где хранятся услуги. Для backend замените URL и контракт здесь.
const source = `${import.meta.env.BASE_URL}products.json`;
export async function getProducts({ signal } = {}) {
  const response = await fetch(source, { signal });
  if (!response.ok)
    throw new Error("Не удалось загрузить каталог. Попробуйте ещё раз.");
  const data = await response.json();
  const ids = new Set();
  if (
    !Array.isArray(data) ||
    !data.every((p) => {
      if (
        !p ||
        !Number.isInteger(p.id) ||
        p.id < 1 ||
        ids.has(p.id) ||
        typeof p.title !== "string" ||
        typeof p.category !== "string" ||
        typeof p.description !== "string" ||
        !Number.isFinite(p.price) ||
        p.price < 0 ||
        typeof p.isAvailable !== "boolean" ||
        !["computer", "phone"].includes(p.category) ||
        typeof p.slug !== "string" ||
        !/^[a-z-]+$/.test(p.slug) ||
        typeof p.image !== "string" ||
        !/^images\/[a-z-]+\.svg$/.test(p.image) ||
        !["duration", "terms", "warranty", "heading"].every(
          (key) => typeof p[key] === "string",
        ) ||
        !Array.isArray(p.includes) ||
        !p.includes.every((item) => typeof item === "string")
      )
        return false;
      ids.add(p.id);
      return true;
    })
  )
    throw new Error("Данные каталога имеют неверный формат.");
  return data;
}
export async function getProductById(productId, options) {
  if (!/^[1-9]\d*$/.test(String(productId))) return null;
  const products = await getProducts(options);
  return products.find((p) => p.id === Number(productId)) ?? null;
}
