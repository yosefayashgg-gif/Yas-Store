(function () {
  "use strict";
  const root = document.querySelector("[data-product-detail]");
  if (!root || !window.YasStore) return;
  const products = window.YAS_PRODUCTS || [];
  const id = new URLSearchParams(location.search).get("id");
  const product = products.find(item => item.id === id) || products[0];

  document.title = `${product.name} | Yas Store`;
  document.querySelector('meta[name="description"]')?.setAttribute("content", product.description);
  root.innerHTML = `
    <section class="section product-detail-section">
      <div class="container">
        <div class="detail-breadcrumb"><a href="index.html">الرئيسية</a> &nbsp;/&nbsp; <a href="products.html">الملفات</a> &nbsp;/&nbsp; <span>${product.name}</span></div>
        <div class="product-detail-grid">
          <div class="detail-visual reveal visible">
            <div class="detail-cover" style="--product-color:${product.color};--product-glow:${product.glow}">
              ${product.badge ? `<span class="product-badge">${product.badge}</span>` : ""}
              <div class="product-card-icon">${product.icon}</div>
              <div class="detail-float"><i></i> محسّن وجاهز للتشغيل</div>
            </div>
          </div>
          <div class="detail-info reveal visible">
            <div class="detail-tags"><span>${product.categoryLabel}</span><span>QBCORE</span><span>FIVEM</span></div>
            <h1>${product.name}</h1>
            <p class="detail-lead">${product.longDescription}</p>
            <div class="detail-rating">${product.reviews ? `<span>★★★★★</span><small>${product.rating} من 5 · ${product.reviews} تقييمًا</small>` : "منتج جديد من Yas Store"}</div>
            <div class="detail-price">${product.oldPrice ? `<del>$${product.oldPrice}</del>` : ""}<strong>$${product.price}</strong></div>
            <div class="detail-actions">
              <button class="button button-primary button-lg" type="button" data-buy-now="${product.id}">شراء الملف عبر ديسكورد <span>←</span></button>
              <button class="add-cart-detail" type="button" data-add-cart="${product.id}" aria-label="إضافة إلى السلة"><svg viewBox="0 0 24 24"><path d="M3 3h2l2.2 10.2a2 2 0 0 0 2 1.6h7.7a2 2 0 0 0 2-1.6L20 7H6M12 9v4M10 11h4"/></svg></button>
            </div>
            <div class="purchase-note"><svg viewBox="0 0 24 24"><path d="M20 13c0 5-3.5 7.5-8 9-4.5-1.5-8-4-8-9V5l8-3 8 3v8ZM9 12l2 2 4-5"/></svg><span>طلب آمن عبر تذكرة Yas Store، مع دعم التثبيت والتحديثات.</span></div>
            <div class="detail-features"><h3>ما الذي ستحصل عليه؟</h3><ul>${product.features.map(feature => `<li>${feature}</li>`).join("")}</ul></div>
            <div class="detail-requirements"><h3>معلومات الملف</h3>${Object.entries(product.requirements).map(([label, value]) => `<div class="requirement-row"><span>${label}</span><b>${value}</b></div>`).join("")}</div>
          </div>
        </div>
      </div>
    </section>`;

  document.querySelector("[data-buy-now]")?.addEventListener("click", () => {
    if (!window.YasStore.getCart().includes(product.id)) window.YasStore.toggleCartItem(product.id);
    window.YasStore.openCart();
  });

  const relatedRoot = document.querySelector("[data-related-products]");
  const related = products.filter(item => item.id !== product.id).sort((a, b) => {
    const aSame = a.category === product.category ? 0 : 1;
    const bSame = b.category === product.category ? 0 : 1;
    return aSame - bSame || a.featured - b.featured;
  }).slice(0, 3);
  relatedRoot.innerHTML = related.map(window.YasStore.cardTemplate).join("");
  relatedRoot.querySelectorAll(".reveal").forEach(item => item.classList.add("visible"));
  window.YasStore.renderCart();
})();
