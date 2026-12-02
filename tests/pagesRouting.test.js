import { test } from 'node:test';
import assert from 'node:assert/strict';
import { getPagesDestination } from '../src/utils/pagesRouting.js';
const origin='https://nb-322.github.io';
const base='/kr5-react-shop/';
test('Pages восстанавливает прямой маршрут с query и hash',()=>{
 const route=base+'order?service=esports#orderForm';
 assert.equal(getPagesDestination(origin+base+'?__mrcyborg_route='+encodeURIComponent(route),base),route);
 assert.equal(getPagesDestination(origin+base+'catalog/1/',base),base+'catalog/1');
 assert.equal(getPagesDestination(origin+base,base),null);
});
test('fallback не переходит на внешние адреса или другой проект',()=>{
 for(const target of ['https://example.com/kr5-react-shop/','//example.com/kr5-react-shop/','/kr2-bootstrap-service/','http://[']) {
  assert.equal(getPagesDestination(origin+base+'?__mrcyborg_route='+encodeURIComponent(target),base),null);
 }
});
