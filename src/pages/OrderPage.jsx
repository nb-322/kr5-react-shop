import { useEffect, useRef, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { useShop } from '../context/ShopContext';
import { validateOrder } from '../utils/formValidation';
import { money } from '../utils/productUtils';
import { readStorage, writeStorage, removeStorage } from '../utils/storage';
import FormField from '../components/FormField';
import LoadState from '../components/LoadState';
const empty = {name:'',email:'',phone:'',product:'',comment:'',consent:false};
const draftKey='shopproject-kr5-order';
function restore() {
 const saved=readStorage(draftKey,{}); const result={...empty};
 for (const key of ['name','email','phone','product','comment']) if (typeof saved?.[key]==='string') result[key]=saved[key];
 return result;
}
export default function OrderPage() {
 const shop=useShop(); const [params]=useSearchParams(); const [values,setValues]=useState(()=>({...restore(),...(params.get('cart')==='1'?{product:'cart'}:params.get('product')?{product:params.get('product')}:{})}));
 const [errors,setErrors]=useState({}); const [attempted,setAttempted]=useState(false); const [busy,setBusy]=useState(false); const [success,setSuccess]=useState(''); const [draftError,setDraftError]=useState(false); const timer=useRef();
 useEffect(()=>()=>clearTimeout(timer.current),[]);
 useEffect(()=>{ if(success) return; const {consent,...draft}=values; if (Object.values(draft).every(value => !value)) { removeStorage(draftKey); return; } setDraftError(!writeStorage(draftKey,draft)); },[values,success]);
 const change=(name,value)=>{const next={...values,[name]:value};setSuccess('');setValues(next);if(attempted)setErrors(validateOrder(next,shop.products,shop.count));};
 const props=name=>({id:name,name,value:values[name],onChange:e=>change(name,e.target.value),'aria-invalid':!!errors[name],'aria-describedby':`${name}-error`});
 const submit=e=>{
  e.preventDefault(); if(busy)return; setAttempted(true); const found=validateOrder(values,shop.products,shop.count); setErrors(found);
  if(Object.keys(found).length){e.currentTarget.querySelector(`[name="${Object.keys(found)[0]}"]`)?.focus();return;}
  setBusy(true); const detail=values.product==='cart'?`${shop.count} шт., ${money(shop.total)}`:shop.products.find(p=>String(p.id)===values.product)?.title;
  timer.current=setTimeout(()=>{setSuccess(`${values.name.trim()}, заявка подготовлена: ${detail}. Это учебная имитация; данные на сервер не отправлялись.`);if(values.product==='cart')shop.clear();removeStorage(draftKey);setValues({...empty});setErrors({});setAttempted(false);setBusy(false);},600);
 };
 return <><p className="eyebrow">СЛЕДУЮЩИЙ ШАГ</p><h1>Оформление заявки</h1><p className="lead">Выберите товар и оставьте контактные данные.</p><LoadState request={shop.request}>{success ? <div className="success" role="status"><h2>Всё готово!</h2><p>{success}</p><Link className="button" to="/catalog">Вернуться к покупкам</Link><button className="secondary" onClick={()=>setSuccess('')}>Новая заявка</button></div> : <div className="order-layout"><form className="order-form" noValidate onSubmit={submit} aria-busy={busy}><fieldset disabled={busy}><legend className="sr-only">Контактные данные и выбор товара</legend>{attempted && Object.keys(errors).length>0 && <p className="error" role="alert">Исправьте ошибки в форме: {Object.keys(errors).length}.</p>}<FormField name="name" label="Имя *" error={errors.name}><input {...props('name')} autoComplete="name" maxLength={100} required/></FormField><FormField name="email" label="E-mail *" error={errors.email}><input {...props('email')} type="email" autoComplete="email" maxLength={200} required/></FormField><FormField name="phone" label="Телефон *" error={errors.phone}><input {...props('phone')} type="tel" autoComplete="tel" placeholder="+7 (999) 123-45-67" maxLength={30} required/></FormField><FormField name="product" label="Товар *" error={errors.product}><select {...props('product')} required><option value="">Выберите товар</option>{shop.count>0 && <option value="cart">Вся корзина — {money(shop.total)}</option>}{shop.products.map(p=><option key={p.id} value={String(p.id)} disabled={!p.isAvailable}>{p.title}{!p.isAvailable?' (нет в наличии)':''}</option>)}</select></FormField>{values.product==='cart' && <p>В корзине {shop.count} шт. Итого: {money(shop.total)}.</p>}<FormField name="comment" label="Комментарий" error={errors.comment}><textarea {...props('comment')} rows={4} maxLength={1000}/></FormField><div className="field"><label className="checkbox"><input id="consent" name="consent" type="checkbox" checked={values.consent} onChange={e=>change('consent',e.target.checked)} aria-invalid={!!errors.consent} aria-describedby="consent-error" required/>Согласен на обработку данных для подготовки заявки *</label><small className="error" id="consent-error">{errors.consent}</small></div><button type="submit">{busy?'Подготавливаем…':'Подготовить заявку'}</button><button type="button" className="secondary" onClick={()=>{setValues({...empty});setErrors({});setAttempted(false);removeStorage(draftKey)}}>Очистить форму</button></fieldset></form><aside className="summary"><h2>Покупка без спешки</h2><p>Проверьте выбранный товар и контактные данные. Поля со звёздочкой обязательны.</p><p>Черновик сохраняется в этом браузере. Согласие нужно подтвердить при каждом открытии формы.</p>{draftError && <p className="error" role="status">Сохранение черновика недоступно.</p>}<small>Учебный магазин. Заявка подготавливается локально.</small></aside></div>}</LoadState></>;
}
