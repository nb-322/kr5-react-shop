import { readFile, writeFile, mkdir } from 'node:fs/promises';

// Сборка Vite уже содержит абсолютные пути с base /kr5-react-shop/.
const directory = new URL('../dist/', import.meta.url);
const index = await readFile(new URL('index.html', directory), 'utf8');
const products = JSON.parse(await readFile(new URL('../public/products.json', import.meta.url), 'utf8'));
const routes = ['catalog', 'computer-services', 'phone-services', 'contacts', 'order', 'cart', ...products.map(product => `catalog/${product.id}`)];
for (const route of routes) {
  const entry = new URL(`${route}/`, directory);
  await mkdir(entry, { recursive: true });
  await writeFile(new URL('index.html', entry), index);
}
await writeFile(new URL('.nojekyll', directory), '');
// Неизвестные URL возвращаются к точке входа, затем React восстанавливает маршрут.
await writeFile(new URL('404.html', directory), `<!doctype html>
<html lang="ru"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>MR CYBORG</title>
<script>
  const base = '/kr5-react-shop/';
  const route = location.pathname + location.search + location.hash;
  location.replace(base + '?__mrcyborg_route=' + encodeURIComponent(route));
</script></head><body><p>Открываем страницу…</p><a href="/kr5-react-shop/">На главную</a></body></html>`);
console.log(`GitHub Pages: подготовлены ${routes.length} маршрутов и fallback 404.`);
