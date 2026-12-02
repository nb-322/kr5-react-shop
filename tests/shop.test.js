import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { selectProducts } from "../src/utils/productUtils.js";
import { sanitizeCart, cartTotals } from "../src/utils/cartUtils.js";
import { validateOrder, isFaceitProfile } from "../src/utils/formValidation.js";
const products = JSON.parse(
  readFileSync(new URL("../public/products.json", import.meta.url)),
);
test("совместные поиск, категория, цены и сортировка не меняют исходные услуги", () => {
  const copy = JSON.stringify(products);
  assert.deepEqual(
    selectProducts(products, {
      query: "  ЗАМЕНА ",
      category: "phone",
      sort: "price-asc",
    }).map((p) => p.slug),
    ["battery", "camera", "screen"],
  );
  assert.equal(
    selectProducts(products, { min: "8000", max: "1000" }).length,
    0,
  );
  assert.equal(selectProducts(products, { max: "0" }).length, 0);
  assert.equal(JSON.stringify(products), copy);
});
test("корзина отбрасывает подменённые и повторные позиции; цены берутся из каталога", () => {
  assert.deepEqual(
    sanitizeCart(
      [
        { id: 1, quantity: 2, price: 1 },
        { id: 1, quantity: 3 },
        { id: 999, quantity: 1 },
        { id: 2, quantity: -1 },
        { id: 3, quantity: 1.5 },
      ],
      products,
    ),
    [{ id: 1, quantity: 2 }],
  );
  assert.deepEqual(sanitizeCart({ items: [] }, products), []);
  assert.deepEqual(
    cartTotals(
      [
        { id: 1, quantity: 2 },
        { id: 5, quantity: 1 },
      ],
      products,
      "STUDENT10",
    ),
    { count: 3, subtotal: 9200, discount: 920, total: 8280 },
  );
});
test("форма проверяет контакты, доступность услуги, согласие и пустую корзину", () => {
  const good = {
    name: "Никита",
    email: "name@example.ru",
    phone: "+7 (999) 123-45-67",
    product: "1",
    comment: "",
    consent: true,
    rating: "0",
    profile: "",
  };
  assert.deepEqual(validateOrder(good, products, 0), {});
  assert.equal(
    Object.keys(
      validateOrder(
        {
          ...good,
          name: " ",
          email: "a@b",
          phone: "123",
          product: "999",
          consent: false,
        },
        products,
        0,
      ),
    ).length,
    5,
  );
  assert.ok(validateOrder({ ...good, product: "cart" }, products, 0).product);
  assert.deepEqual(
    validateOrder({ ...good, product: "cart" }, products, 3),
    {},
  );
});
test("скидка FACEIT требует настоящий URL профиля, а не похожий домен", () => {
  const esports = products.find((p) => p.slug === "esports");
  const good = {
    name: "Никита",
    email: "name@example.ru",
    phone: "+79991234567",
    product: String(esports.id),
    comment: "",
    consent: true,
    rating: "20",
    profile: "https://www.faceit.com/en/players/test-player",
  };
  assert.deepEqual(validateOrder(good, products, 0), {});
  assert.ok(validateOrder({ ...good, profile: "" }, products, 0).profile);
  assert.ok(validateOrder({ ...good, rating: "99" }, products, 0).rating);
  assert.equal(
    isFaceitProfile("https://faceit.com.attacker.test/en/players/test"),
    false,
  );
  assert.equal(isFaceitProfile("javascript:alert(1)"), false);
  assert.equal(isFaceitProfile("https://faceit.com/en/players/test"), true);
});
