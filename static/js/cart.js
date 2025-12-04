function renderCart(){
  let cart = JSON.parse(localStorage.getItem('cart')||'[]');
  const box = document.getElementById('cartItems');
  if(!box) return;
  if(cart.length===0){ box.innerHTML = '<p>السلة فارغة</p>'; document.getElementById('cartSummary').innerHTML=''; return; }
  let html = '<div class="list-group">'; let total=0;
  cart.forEach(it=>{
    total += it.price * it.qty;
    html += `<div class="list-group-item d-flex justify-content-between align-items-center">
      <div class="d-flex align-items-center"><img src="${it.image}" class="product-small me-3"><div><h6 class="mb-0">${it.name}</h6><small class="text-muted">${it.price} جنيه</small></div></div>
      <div class="d-flex align-items-center gap-2"><input type="number" min="1" value="${it.qty}" onchange="changeQty(${it.id}, this.value)" class="form-control form-control-sm" style="width:90px"><button class="btn btn-danger btn-sm" onclick="removeItem(${it.id})">حذف</button></div>
    </div>`;
  });
  html += '</div>';
  box.innerHTML = html;
  document.getElementById('cartSummary').innerHTML = `<div class="d-flex justify-content-between align-items-center"><div><strong>المجموع:</strong> ${total} جنيه</div><div><a href="/checkout" class="btn btn-accent">إتمام الطلب</a></div></div>`;
  updateCartBadge();
}
function changeQty(id, val){ let cart = JSON.parse(localStorage.getItem('cart')||'[]'); let it = cart.find(x=>x.id===id); if(it){ it.qty = Math.max(1, parseInt(val)||1); localStorage.setItem('cart', JSON.stringify(cart)); renderCart(); } updateCartBadge(); }
function removeItem(id){ let cart = JSON.parse(localStorage.getItem('cart')||'[]'); cart = cart.filter(x=>x.id!==id); localStorage.setItem('cart', JSON.stringify(cart)); renderCart(); updateCartBadge(); }
function updateCartBadge(){ let cart = JSON.parse(localStorage.getItem('cart')||'[]'); let el = document.getElementById('cartCount'); if(el) el.innerText = cart.reduce((s,i)=>s+i.qty,0); }
renderCart();
