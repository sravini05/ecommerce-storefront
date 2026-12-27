import test from 'node:test';
import assert from 'node:assert/strict';
import {products,changeQty,subtotal,shipping} from '../src/data.js';
test('catalog has twelve unique products',()=>assert.equal(new Set(products.map(p=>p.id)).size,12));
test('add, increment and remove',()=>{let cart=changeQty({},1,1);assert.equal(cart[1],1);cart=changeQty(cart,1,1);assert.equal(cart[1],2);assert.deepEqual(changeQty(cart,1,-2),{})});
test('subtotal uses catalog prices',()=>assert.equal(subtotal({1:2,6:1}),5397));
test('shipping fee and threshold',()=>{assert.equal(shipping(0),0);assert.equal(shipping(1998),99);assert.equal(shipping(1999),0)});
test('quantity cannot exceed 99',()=>assert.equal(changeQty({1:99},1,1)[1],99));
