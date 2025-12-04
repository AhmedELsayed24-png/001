document.getElementById('checkoutForm').addEventListener('submit', function(e){
  e.preventDefault();
  const name = document.getElementById('name').value.trim();
  const phone = document.getElementById('phone').value.trim();
  const address = document.getElementById('address').value.trim();
  if(!name || !phone || !address){ alert('املأ الحقول المطلوبة'); return; }
  let cart = JSON.parse(localStorage.getItem('cart')||'[]');
  if(cart.length===0){ alert('السلة فارغة'); return; }
  const total = cart.reduce((s,i)=>s+i.qty*i.price,0);
  const order = {id:Date.now(), customer:{name,phone,address}, total, items:cart};
  let orders = JSON.parse(localStorage.getItem('orders')||'[]'); orders.push(order); localStorage.setItem('orders', JSON.stringify(orders));
  localStorage.removeItem('cart');
  window.location = '/success#' + order.id;
});
