// modern home.js
function updateCartCount(){
  const el = document.getElementById('cartCount');
  if(!el) return;
  let cart = JSON.parse(localStorage.getItem('cart')||'[]');
  el.innerText = cart.reduce((s,i)=>s+i.qty,0);
}
fetch('/api/products').then(r=>r.json()).then(data=>{
  const box = document.getElementById('products');
  data.forEach(p=>{
    box.innerHTML += `
    <div class="col-12 col-md-4 mb-4">
      <div class="card p-3 h-100">
        <img src="${p.image}" class="product-img mb-3" alt="${p.name}">
        <div class="d-flex justify-content-between align-items-start">
          <div>
            <h6 class="mb-1">${p.name}</h6>
            <p class="text-muted mb-2">${p.price} جنيه</p>
          </div>
          <div class="d-flex flex-column gap-2">
            <button class="btn btn-sm btn-outline-secondary" onclick='view(${JSON.stringify(p).replace(/'/g,"\\'")})'>عرض</button>
            <button class="btn btn-accent btn-sm" onclick='addToCart(${JSON.stringify(p).replace(/'/g,"\\'")})'>أضف</button>
          </div>
        </div>
      </div>
    </div>`;
  });
  updateCartCount();
});
function addToCart(p){
  let cart=JSON.parse(localStorage.getItem('cart')||'[]');
  let it=cart.find(x=>x.id===p.id);
  if(it) it.qty+=1; else {p.qty=1; cart.push(p);}
  localStorage.setItem('cart',JSON.stringify(cart));
  updateCartCount();
  const t = document.createElement('div'); t.innerText='أضيفت للسلة'; t.className='toast-feedback'; document.body.appendChild(t); setTimeout(()=>t.remove(),1200);
}
function view(p){
  // open product page
  window.location = '/product/'+p.id;
}
// search filter
document.addEventListener('DOMContentLoaded', ()=>{
  const search = document.getElementById('search');
  if(!search) return;
  search.addEventListener('input', ()=>{
    const q = search.value.trim().toLowerCase();
    document.querySelectorAll('#products .card').forEach(card=>{
      const txt = card.querySelector('h6').innerText.toLowerCase();
      card.parentElement.style.display = txt.includes(q) ? '' : 'none';
    });
  });
});
