window.addEventListener('load', function(){
  const id = location.hash.replace('#','');
  const orders = JSON.parse(localStorage.getItem('orders')||'[]');
  const order = orders.find(o=>String(o.id) === String(id));
  if(!order){ document.getElementById('cartSummary').innerText = 'لم نعثر على معلومات الطلب.'; return; }
  let info = `رقم الطلب: ${order.id} | المجموع: ${order.total} جنيه | اسم العميل: ${order.customer.name}`;
  const div = document.createElement('div'); div.className='container my-5 text-center'; div.innerHTML = `<h3>تم استلام الطلب</h3><p>${info}</p><a href="/" class="btn btn-accent mt-3">العودة للمتجر</a>`; document.body.appendChild(div);
});
