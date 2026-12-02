import { useState } from 'react';
import { useShop } from '../context/ShopContext';
import { selectProducts } from '../utils/productUtils';
import CatalogControls from '../components/CatalogControls';
import ProductList from '../components/ProductList';
import LoadState from '../components/LoadState';
const initial = {query:'',category:'',sort:'',min:'',max:''};
export default function CatalogPage() {
 const {products,request}=useShop(); const [filters,setFilters]=useState(initial);
 const visible=selectProducts(products,filters);
 return <><p className="eyebrow">СОБЕРИ СВОЙ НАБОР</p><h1>Каталог товаров</h1><p className="lead">Продуманные детали для каждого дня.</p><CatalogControls filters={filters} onChange={setFilters} onReset={()=>setFilters(initial)}/><LoadState request={request}><p role="status" className="result-count">Найдено {visible.length} из {products.length}</p>{visible.length ? <ProductList products={visible}/> : <div className="empty"><h2>Товары не найдены</h2><p>Измените запрос или сбросьте фильтры.</p><button onClick={()=>setFilters(initial)}>Показать все товары</button></div>}</LoadState></>;
}
