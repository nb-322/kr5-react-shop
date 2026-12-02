import { useCallback } from 'react';
import { Link, useParams } from 'react-router-dom';
import { getProductById } from '../api/productsApi';
import { useRequest } from '../hooks/useRequest';
import { useShop } from '../context/ShopContext';
import { categoryNames, money } from '../utils/productUtils';
import LoadState from '../components/LoadState';
export default function ProductPage() {
 const {productId}=useParams(); const loader=useCallback(options=>getProductById(productId,options),[productId]); const request=useRequest(loader,productId); const {add,request:catalogRequest}=useShop(); const p=request.data;
 return <><Link to="/catalog">Вернуться в каталог</Link><LoadState request={request}>{p ? <section className="product-detail"><div className="product-detail__image"><img src={`${import.meta.env.BASE_URL}${p.image}`} alt={p.title}/></div><div><p className="eyebrow">{categoryNames[p.category]}</p><h1>{p.title}</h1><p className="lead">{p.description}</p><p className={p.isAvailable?'available':'muted'}>{p.isAvailable?'В наличии':'Нет в наличии'}</p><dl><div><dt>Рейтинг</dt><dd>{p.rating} / 5</dd></div><div><dt>Артикул</dt><dd>SP-{String(p.id).padStart(3,'0')}</dd></div><div><dt>Категория</dt><dd>{categoryNames[p.category]}</dd></div></dl><strong className="price">{money(p.price)}</strong><div className="actions"><button disabled={!p.isAvailable || catalogRequest.loading || !!catalogRequest.error} onClick={()=>add(p.id)}>В корзину</button>{p.isAvailable && <Link className="button secondary" to={`/order?product=${p.id}`}>Оформить заявку</Link>}</div></div></section> : <div className="empty"><h1>Товар не найден</h1><p>Возможно, ссылка устарела.</p><Link to="/catalog">Открыть каталог</Link></div>}</LoadState></>;
}
