export function validateOrder(values, products, count) {
  const errors = {};
  if (values.name.trim().length < 2) errors.name = 'Введите имя длиной от 2 символов.';
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) errors.email = 'Введите корректный e-mail.';
  if (!/^[+\d\s()\-]+$/.test(values.phone.trim()) || !/^[78]\d{10}$/.test(values.phone.replace(/\D/g,''))) errors.phone = 'Введите 11 цифр, начиная с +7 или 8.';
  if (values.product === 'cart' ? count === 0 : !products.some(p => String(p.id) === values.product && p.isAvailable)) errors.product = 'Выберите товар в наличии или непустую корзину.';
  if (values.comment.length > 1000) errors.comment = 'Комментарий должен быть не длиннее 1000 символов.';
  if (!values.consent) errors.consent = 'Необходимо согласие на обработку данных.';
  return errors;
}
