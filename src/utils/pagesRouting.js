const redirectParameter = '__mrcyborg_route';

export function getPagesDestination(currentUrl, base) {
  const current = new URL(currentUrl);
  const redirect = current.searchParams.get(redirectParameter);
  if (redirect) {
    let target;
    try { target = new URL(redirect, current.origin); } catch { return null; }
    // Восстанавливаем только путь этого приложения, без внешних переходов.
    if (target.origin !== current.origin || !target.pathname.startsWith(base)) return null;
    return target.pathname + target.search + target.hash;
  }
  // Pages добавляет / для статических каталогов. Канонический путь SPA — без него.
  if (current.pathname.startsWith(base) && current.pathname !== base && current.pathname.endsWith('/')) {
    return current.pathname.slice(0, -1) + current.search + current.hash;
  }
  return null;
}

export function restorePagesRoute() {
  const destination = getPagesDestination(window.location.href, import.meta.env.BASE_URL);
  if (destination) window.history.replaceState(window.history.state, '', destination);
}
