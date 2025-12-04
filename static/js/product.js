fetch(`/api/product/${PRODUCT_ID}`).then(r=>r.json()).then(p=>{
  document.getElementById('productDetails').innerHTML = `
  <div class="row g-4">
    <div class="col-md-6"><img src="${p.image}" class="img-fluid rounded" style="object-fit:cover;max-height:540px"></div>
    <div class="col-md-6">
      <h2>${p.name}</h2>
      <p class="text-muted">${p.desc}</p>
      <h4 class="mb-3">${p.price} جنيه</h4>
      <div class="d-flex gap-2 align-items-center">
        <input id="qty" type="number" min="1" value="1" class="form-control" style="width:120px">
        <button id="add" class="btn btn-accent">أضف إلى السلة</button>
      </div>
    </div>
  </div>`;
  document.getElementById('add').onclick = ()=>{
    const qty = parseInt(document.getElementById('qty').value) || 1;
    let cart = JSON.parse(localStorage.getItem('cart')||'[]');
    let it = cart.find(x=>x.id===p.id);
    if(it) it.qty += qty; else {p.qty = qty; cart.push(p);}
    localStorage.setItem('cart', JSON.stringify(cart));
    alert('تمت الإضافة للسلة');
  }
});
