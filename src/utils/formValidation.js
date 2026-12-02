export function isFaceitProfile(value) {
  try {
    const url = new URL(value);
    return (
      ["https:", "http:"].includes(url.protocol) &&
      ["faceit.com", "www.faceit.com"].includes(url.hostname) &&
      /^\/(?:[a-z]{2}\/)?players\/[^/]+\/?$/.test(url.pathname)
    );
  } catch {
    return false;
  }
}
export function validateOrder(values, products, count) {
  const errors = {};
  if (values.name.trim().length < 2)
    errors.name = "Введите имя длиной от 2 символов.";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim()))
    errors.email = "Введите корректный e-mail.";
  if (
    !/^[+\d\s()\-]+$/.test(values.phone.trim()) ||
    !(
      /^[78]\d{10}$/.test(values.phone.replace(/\D/g, "")) ||
      /^\d{10}$/.test(values.phone.replace(/\D/g, ""))
    )
  )
    errors.phone = "Введите 10 цифр номера без +7 или 11 цифр с 7/8.";
  const product = products.find((p) => String(p.id) === values.product);
  if (values.product === "cart" ? count === 0 : !product?.isAvailable)
    errors.product = "Выберите доступную услугу или непустую корзину.";
  if (product?.slug === "esports") {
    if (!["0", "5", "10", "15", "20"].includes(values.rating))
      errors.rating = "Выберите уровень из списка.";
    if (
      (Number(values.rating) > 0 || values.profile?.trim()) &&
      !isFaceitProfile(values.profile?.trim())
    )
      errors.profile = "Укажите ссылку на профиль игрока FACEIT.";
  }
  if (values.comment.length > 1000)
    errors.comment = "Комментарий должен быть не длиннее 1000 символов.";
  if (!values.consent)
    errors.consent = "Необходимо согласие на обработку данных.";
  return errors;
}
