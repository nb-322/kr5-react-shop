import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { selectProducts } from '../src/utils/productUtils.js';
import { sanitizeCart, cartTotals } from '../src/utils/cartUtils.js';
import { validateOrder } from '../src/utils/formValidation.js';
const products=JSON.parse(readFileSync(new URL('../public/products.json',import.meta.url)));
test('совместные фильтры, поиск, сортировка и исходный порядок',()=>{
 const copy=JSON.stringify(products);
 assert.deepEqual(selectProducts(products,{query:'  КЛАВИАТУРА ',category:'keyboards',sort:'price-asc'}).map(p=>p.id),[8,2]);
 assert.equal(selectProducts(products,{min:'8000',max:'1000'}).length,0);
 assert.equal(selectProducts(products,{max:'0'}).length,0);
 assert.equal(JSON.stringify(products),copy);
});
test('хранилище не позволяет подменить цену и добавить неверные позиции',()=>{
 assert.deepEqual(sanitizeCart([{id:1,quantity:2,price:1},{id:1,quantity:3},{id:6,quantity:1},{id:999,quantity:1},{id:2,quantity:-1},{id:3,quantity:1.5}],products),[{id:1,quantity:2}]);
 assert.deepEqual(sanitizeCart({items:[]},products),[]);
 assert.deepEqual(cartTotals([{id:1,quantity:2},{id:4,quantity:1}],products,'STUDENT10'),{count:3,subtotal:17000,discount:1700,total:15300});
});
test('форма отвергает пустые поля, неверный телефон, e-mail и недоступный товар',()=>{
 const good={name:'Никита',email:'name@example.ru',phone:'+7 (999) 123-45-67',product:'1',comment:'',consent:true};
 assert.deepEqual(validateOrder(good,products,0),{});
 assert.equal(Object.keys(validateOrder({...good,name:' ',email:'a@b',phone:'123',product:'6',consent:false},products,0)).length,5);
 assert.ok(validateOrder({...good,product:'cart'},products,0).product);
 assert.deepEqual(validateOrder({...good,product:'cart'},products,3),{});
});
