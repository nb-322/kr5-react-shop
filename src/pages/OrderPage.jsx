import OriginalOrder from "../original/OriginalOrder";
import { useEffect, useRef, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { useShop } from "../context/ShopContext";
import { validateOrder } from "../utils/formValidation";
import { money } from "../utils/productUtils";
import { readStorage, writeStorage, removeStorage } from "../utils/storage";
const empty = {
  name: "",
  email: "",
  phone: "",
  product: "",
  comment: "",
  device: "",
  delivery: "Привезу сам",
  rating: "0",
  profile: "",
  consent: false,
};
const draftKey = "mr-cyborg-kr5-order";
function restore() {
  const saved = readStorage(draftKey, {});
  const result = { ...empty };
  for (const key of Object.keys(empty))
    if (key !== "consent" && typeof saved?.[key] === "string")
      result[key] = saved[key];
  return result;
}
export default function OrderPage() {
  const shop = useShop();
  const [params] = useSearchParams();
  const requestedSlug = params.get("service");
  const [values, setValues] = useState(() => ({
    ...restore(),
    ...(params.get("cart") === "1"
      ? { product: "cart" }
      : params.get("product")
        ? { product: params.get("product") }
        : requestedSlug
          ? { product: "" }
          : {}),
  }));
  const [errors, setErrors] = useState({});
  const [attempted, setAttempted] = useState(false);
  const [busy, setBusy] = useState(false);
  const [success, setSuccess] = useState(null);
  const [draftError, setDraftError] = useState(false);
  const timer = useRef();
  useEffect(() => () => clearTimeout(timer.current), []);
  useEffect(() => {
    if (!requestedSlug || !shop.request.data) return;
    const product = shop.products.find((p) => p.slug === requestedSlug);
    if (product)
      setValues((current) => ({ ...current, product: String(product.id) }));
  }, [requestedSlug, shop.request.data]);
  useEffect(() => {
    if (success) return;
    const { consent, ...draft } = values;
    if (Object.entries(draft).every(([key, value]) => value === empty[key])) {
      removeStorage(draftKey);
      return;
    }
    setDraftError(!writeStorage(draftKey, draft));
  }, [values, success]);
  const selected = shop.products.find((p) => String(p.id) === values.product);
  const esports = selected?.slug === "esports";
  const faceitDiscount =
    esports && ["0", "5", "10", "15", "20"].includes(values.rating)
      ? Number(values.rating)
      : 0;
  const estimate =
    values.product === "cart"
      ? shop.total
      : selected
        ? Math.round(selected.price * (1 - faceitDiscount / 100))
        : 0;
  const change = (name, value) => {
    setSuccess(null);
    const next = { ...values, [name]: value };
    setValues(next);
    if (attempted) setErrors(validateOrder(next, shop.products, shop.count));
  };
  const props = (name) => ({
    id: `order-${name === "product" ? "service" : name === "consent" ? "agree" : name}`,
    name,
    value: values[name],
    onChange: (event) => change(name, event.target.value),
    "aria-invalid": !!errors[name],
    "aria-describedby": `order-${name === "product" ? "service" : name}-error`,
  });
  const reset = () => {
    setValues({ ...empty, product: requestedSlug ? String(shop.products.find(p=>p.slug===requestedSlug)?.id || "") : params.get("cart")==="1" ? "cart" : params.get("product") || "" });
    setSuccess(null);
    setErrors({});
    setAttempted(false);
    removeStorage(draftKey);
  };
  const submit = (event) => {
    event.preventDefault();
    if (busy) return;
    setAttempted(true);
    const found = validateOrder(values, shop.products, shop.count);
    setErrors(found);
    if (Object.keys(found).length) {
      event.currentTarget
        .querySelector(`[name="${Object.keys(found)[0]}"]`)
        ?.focus();
      return;
    }
    const cartOrder = values.product === "cart";
    const lines = [
      "MR CYBORG — заявка на ремонт",
      `Имя: ${values.name.trim()}`,
      `E-mail: ${values.email.trim()}`,
      `Телефон: ${values.phone}`,
      `Устройство: ${values.device.trim() || "Не указано"}`,
      `Передача техники: ${values.delivery}`,
      `Задача: ${values.comment.trim() || "Не указана"}`,
    ];
    if (cartOrder) {
      for (const item of shop.items) {
        const product = shop.products.find((p) => p.id === item.id);
        lines.push(
          `${product.title} × ${item.quantity}: от ${money(product.price * item.quantity)}`,
        );
      }
      if (shop.promo)
        lines.push(
          `Промокод: ${shop.promo}. Скидка на работы: ${money(shop.discount)}`,
        );
    } else lines.push(`Услуга: ${selected.title}`);
    if (esports)
      lines.push(
        `Скидка FACEIT: ${faceitDiscount}% (после подтверждения)`,
        `Профиль: ${values.profile || "Не указан"}`,
      );
    lines.push(
      `Предварительный итог: от ${money(estimate)}`,
      "Детали оплачиваются отдельно. Окончательная смета после диагностики.",
    );
    const receipt = lines.join("\n");
    setBusy(true);
    timer.current = setTimeout(() => {
      setSuccess({ name: values.name.trim(), receipt });
      downloadReceipt(receipt);
      if (cartOrder) shop.clear();
      removeStorage(draftKey);
      setErrors({});
      setAttempted(false);
      setBusy(false);
    }, 600);
  };
  const downloadReceipt = (receipt) => {
    const url = URL.createObjectURL(
      new Blob(["\ufeff" + receipt], {
        type: "text/plain;charset=utf-8",
      }),
    );
    const link = document.createElement("a");
    link.href = url;
    link.download = "mr-cyborg-request.txt";
    document.body.append(link);
    link.click();
    link.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  };
  return (
    <OriginalOrder
      values={values}
      errors={errors}
      props={props}
      change={change}
      esports={esports}
      estimate={estimate}
      busy={busy}
      success={success}
      submit={submit}
      reset={reset}
    />
  );
}
