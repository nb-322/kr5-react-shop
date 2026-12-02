import { createContext, useContext, useEffect, useState } from "react";
import { getProducts } from "../api/productsApi";
import { useRequest } from "../hooks/useRequest";
import { readStorage, writeStorage } from "../utils/storage";
import { sanitizeCart, cartTotals } from "../utils/cartUtils";
const ShopContext = createContext(null);
export function ShopProvider({ children }) {
  const request = useRequest(getProducts);
  const products = request.data || [];
  const [savedItems, setItems] = useState(() =>
    readStorage("mr-cyborg-kr5-cart", []),
  );
  const [promo, setPromo] = useState(() =>
    readStorage("mr-cyborg-kr5-promo", "") === "STUDENT10" ? "STUDENT10" : "",
  );
  const [storageError, setStorageError] = useState(false);
  const [notice, setNotice] = useState("");
  const items = sanitizeCart(savedItems, products);
  useEffect(() => {
    if (!request.data) return;
    setStorageError(
      !writeStorage(
        "mr-cyborg-kr5-cart",
        sanitizeCart(savedItems, request.data),
      ),
    );
  }, [savedItems, request.data]);
  useEffect(() => {
    if (!writeStorage("mr-cyborg-kr5-promo", promo)) setStorageError(true);
  }, [promo]);
  useEffect(() => {
    if (!notice) return;
    const timer = setTimeout(() => setNotice(""), 3500);
    return () => clearTimeout(timer);
  }, [notice]);
  const add = (id) => {
    if (!products.some((p) => p.id === id && p.isAvailable)) return;
    setItems((old) => {
      const clean = sanitizeCart(old, products);
      const item = clean.find((i) => i.id === id);
      return item
        ? clean.map((i) =>
            i.id === id ? { ...i, quantity: Math.min(99, i.quantity + 1) } : i,
          )
        : [...clean, { id, quantity: 1 }];
    });
    setNotice("Услуга добавлена в корзину.");
  };
  const quantity = (id, value) =>
    setItems((old) =>
      sanitizeCart(old, products)
        .map((i) =>
          i.id === id
            ? { ...i, quantity: Math.max(0, Math.min(99, value)) }
            : i,
        )
        .filter((i) => i.quantity > 0),
    );
  const remove = (id) =>
    setItems((old) => sanitizeCart(old, products).filter((i) => i.id !== id));
  const clear = () => {
    setItems([]);
    setPromo("");
  };
  return (
    <ShopContext.Provider
      value={{
        products,
        request,
        items,
        promo,
        setPromo,
        add,
        quantity,
        remove,
        clear,
        ...cartTotals(items, products, promo),
      }}
    >
      {children}
      {storageError && (
        <p className="storage-warning" role="status">
          Хранилище недоступно. Корзина работает до закрытия страницы.
        </p>
      )}
      <div className={`toast ${notice ? "toast--visible" : ""}`} role="status">
        {notice}
      </div>
    </ShopContext.Provider>
  );
}
export const useShop = () => useContext(ShopContext);
