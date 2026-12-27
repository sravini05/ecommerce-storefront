export const products = [
  {id:1,name:'Studio Wireless Headphones',category:'Tech',price:2499,original:3299,tag:'Best seller',symbol:'🎧',description:'An immersive wireless listening experience with cushioned ear cups and a clean, understated design.'},
  {id:2,name:'Pulse Smartwatch',category:'Tech',price:1999,original:2799,tag:'Sale',symbol:'⌚',description:'Stay on top of your everyday routine with a sleek wearable and comfortable adjustable strap.'},
  {id:3,name:'Everyday Canvas Sneakers',category:'Fashion',price:1499,original:1999,tag:'New',symbol:'👟',description:'Lightweight, versatile canvas sneakers for your everyday wardrobe.'},
  {id:4,name:'Trail Daypack',category:'Accessories',price:1299,original:1599,tag:'',symbol:'🎒',description:'A practical daypack with a roomy main compartment and a timeless olive finish.'},
  {id:5,name:'Pocket Bluetooth Speaker',category:'Tech',price:1099,original:1499,tag:'',symbol:'🔊',description:'Compact wireless sound for your desk, travels and weekend adventures.'},
  {id:6,name:'Morning Ceramic Mug',category:'Home',price:399,original:499,tag:'',symbol:'☕',description:'A minimal ceramic mug designed for slow mornings and your favourite warm drink.'},
  {id:7,name:'Metro Crossbody Bag',category:'Accessories',price:1199,original:1599,tag:'New',symbol:'👜',description:'A compact carryall for your essentials, with an adjustable strap.'},
  {id:8,name:'Arc Desk Lamp',category:'Home',price:1599,original:1999,tag:'',symbol:'💡',description:'A modern desk lamp with a simple silhouette to brighten your workspace.'},
  {id:9,name:'Cloud Wireless Earbuds',category:'Tech',price:1799,original:2299,tag:'',symbol:'🎵',description:'Pocket-sized wireless earbuds with a compact charging case.'},
  {id:10,name:'Classic Cotton Tee',category:'Fashion',price:699,original:899,tag:'',symbol:'👕',description:'Soft cotton, relaxed fit and an easy-to-style navy finish.'},
  {id:11,name:'Flow Steel Bottle',category:'Home',price:649,original:799,tag:'',symbol:'🧴',description:'A reusable stainless steel bottle for your daily hydration.'},
  {id:12,name:'Frame Sunglasses',category:'Accessories',price:799,original:999,tag:'',symbol:'🕶️',description:'Minimal black frames to complete your everyday look.'}
];
export const currency = n => '₹'+n.toLocaleString('en-IN');
export const shipping = total => total === 0 || total >= 1999 ? 0 : 99;
export const changeQty = (cart,id,delta) => {
  const result={...cart}; const next=(result[id]||0)+delta;
  if(next<=0) delete result[id]; else result[id]=Math.min(99,next);
  return result;
};
export const subtotal = cart => products.reduce((sum,p)=>sum+p.price*(cart[p.id]||0),0);
