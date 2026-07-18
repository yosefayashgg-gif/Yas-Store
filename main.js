(function () {
  "use strict";

  const products = window.YAS_PRODUCTS || [];
  const discordUrl = "https://discord.gg/b5bAhj8ERA";
  const cartKey = "yas-store-cart-v1";
  let toastTimer;

  function getCart() {
    try {
      const saved = JSON.parse(localStorage.getItem(cartKey) || "[]");
      return Array.isArray(saved) ? saved.filter(id => products.some(p => p.id === id)) : [];
    } catch (_) {
      return [];
    }
  }

  function saveCart(cart) {
    localStorage.setItem(cartKey, JSON.stringify(cart));
    renderCart();
  }

  function toggleCartItem(id) {
    const cart = getCart();
    const position = cart.indexOf(id);
    const product = products.find(item => item.id === id);
    if (position >= 0) {
      cart.splice(position, 1);
      showToast(`تمت إزالة ${product ? product.name : "الملف"} من السلة`);
    } else {
      cart.push(id);
      showToast(`تمت إضافة ${product ? product.name : "الملف"} إلى السلة`);
    }
    saveCart(cart);
  }

  function showToast(message) {
    const toast = document.querySelector("[data-toast]");
    if (!toast) return;
    clearTimeout(toastTimer);
    toast.textContent = message;
    toast.classList.add("show");
    toastTimer = setTimeout(() => toast.classList.remove("show"), 2600);
  }

  function cardTemplate(product) {
    const isAdded = getCart().includes(product.id);
    return `
      <article class="product-card reveal" style="--product-color:${product.color};--product-glow:${product.glow}">
        <a class="product-visual" href="product.html?id=${encodeURIComponent(product.id)}" aria-label="عرض ${product.name}">
          ${product.badge ? `<span class="product-badge">${product.badge}</span>` : ""}
          <div class="product-card-icon">${product.icon}</div>
          <span class="product-code">${product.code.replace(/\n/g, "<br>")}</span>
        </a>
        <div class="product-body">
          <div class="product-topline"><span class="product-category">${product.categoryLabel}</span><span class="product-rating">${product.reviews ? `★ ${product.rating} <small>(${product.reviews})</small>` : "منتج جديد"}</span></div>
          <h3><a href="product.html?id=${encodeURIComponent(product.id)}">${product.name}</a></h3>
          <p>${product.description}</p>
          <div class="product-footer">
            <div class="price">${product.oldPrice ? `<del>$${product.oldPrice}</del>` : ""}<strong>$${product.price}</strong></div>
            <button class="add-cart ${isAdded ? "added" : ""}" type="button" data-add-cart="${product.id}" aria-label="${isAdded ? "إزالة من" : "إضافة إلى"} السلة">
              ${isAdded ? '<svg viewBox="0 0 24 24"><path d="m5 12 4 4L19 6"/></svg>' : '<svg viewBox="0 0 24 24"><path d="M3 3h2l2.2 10.2a2 2 0 0 0 2 1.6h7.7a2 2 0 0 0 2-1.6L20 7H6M12 9v4M10 11h4"/></svg>'}
            </button>
          </div>
        </div>
      </article>`;
  }

  function renderFeatured() {
    const root = document.querySelector("[data-featured-products]");
    if (!root) return;
    root.innerHTML = products.slice().sort((a, b) => a.featured - b.featured).slice(0, 6).map(cardTemplate).join("");
    observeReveals(root);
  }

  function renderCart() {
    const cart = getCart();
    document.querySelectorAll("[data-cart-count]").forEach(node => node.textContent = String(cart.length));
    document.querySelectorAll("[data-add-cart]").forEach(button => {
      const added = cart.includes(button.dataset.addCart);
      button.classList.toggle("added", added);
      button.setAttribute("aria-label", `${added ? "إزالة من" : "إضافة إلى"} السلة`);
      button.innerHTML = added
        ? '<svg viewBox="0 0 24 24"><path d="m5 12 4 4L19 6"/></svg>'
        : '<svg viewBox="0 0 24 24"><path d="M3 3h2l2.2 10.2a2 2 0 0 0 2 1.6h7.7a2 2 0 0 0 2-1.6L20 7H6M12 9v4M10 11h4"/></svg>';
    });
    const itemsRoot = document.querySelector("[data-cart-items]");
    if (!itemsRoot) return;
    const selected = cart.map(id => products.find(p => p.id === id)).filter(Boolean);
    if (!selected.length) {
      itemsRoot.innerHTML = '<div class="empty-cart"><div class="feature-icon"><svg viewBox="0 0 24 24"><path d="M3 3h2l2.2 10.2a2 2 0 0 0 2 1.6h7.7a2 2 0 0 0 2-1.6L20 7H6"/></svg></div><h4>السلة فارغة</h4><p>أضف الملفات التي تناسب سيرفرك.</p></div>';
    } else {
      itemsRoot.innerHTML = selected.map(product => `
        <div class="cart-item">
          <div class="cart-thumb" style="--product-color:${product.color}">${product.icon}</div>
          <div class="cart-item-info"><b>${product.name}</b><span>$${product.price}</span></div>
          <button class="remove-cart" type="button" data-remove-cart="${product.id}" aria-label="إزالة ${product.name}">×</button>
        </div>`).join("");
    }
    const total = selected.reduce((sum, product) => sum + product.price, 0);
    const totalNode = document.querySelector("[data-cart-total]");
    if (totalNode) totalNode.textContent = `$${total}`;
    const checkout = document.querySelector("[data-checkout]");
    if (checkout) {
      checkout.href = discordUrl;
      checkout.style.pointerEvents = selected.length ? "auto" : "none";
      checkout.style.opacity = selected.length ? "1" : ".45";
    }
  }

  function openCart() {
    const drawer = document.querySelector("[data-cart-drawer]");
    if (!drawer) return;
    drawer.classList.add("open");
    drawer.setAttribute("aria-hidden", "false");
    document.body.classList.add("drawer-open");
  }

  function closeCart() {
    const drawer = document.querySelector("[data-cart-drawer]");
    if (!drawer) return;
    drawer.classList.remove("open");
    drawer.setAttribute("aria-hidden", "true");
    document.body.classList.remove("drawer-open");
  }

  function observeReveals(root = document) {
    const items = root.querySelectorAll(".reveal:not(.visible)");
    if (!("IntersectionObserver" in window)) {
      items.forEach(item => item.classList.add("visible"));
      return;
    }
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: .1 });
    items.forEach(item => observer.observe(item));
  }

  function initFaq() {
    const list = document.querySelector("[data-faq-list]");
    if (!list) return;
    list.addEventListener("click", event => {
      const button = event.target.closest(".faq-item button");
      if (!button) return;
      const item = button.closest(".faq-item");
      const opening = !item.classList.contains("open");
      list.querySelectorAll(".faq-item").forEach(other => {
        other.classList.remove("open");
        other.querySelector("button").setAttribute("aria-expanded", "false");
      });
      if (opening) {
        item.classList.add("open");
        button.setAttribute("aria-expanded", "true");
      }
    });
  }

  function copyText(text) {
    if (navigator.clipboard && window.isSecureContext) return navigator.clipboard.writeText(text);
    return new Promise((resolve, reject) => {
      const input = document.createElement("textarea");
      input.value = text;
      input.style.position = "fixed";
      input.style.opacity = "0";
      document.body.appendChild(input);
      input.select();
      try { document.execCommand("copy"); resolve(); } catch (error) { reject(error); }
      input.remove();
    });
  }

  function initContactForm() {
    const form = document.querySelector("[data-contact-form]");
    if (!form) return;
    form.addEventListener("submit", async event => {
      event.preventDefault();
      let valid = true;
      form.querySelectorAll("[required]").forEach(field => {
        const value = field.value.trim();
        const minimum = Number(field.getAttribute("minlength") || 1);
        const fieldValid = value.length >= minimum;
        field.classList.toggle("invalid", !fieldValid);
        const error = field.parentElement.querySelector(".field-error");
        if (error) error.textContent = fieldValid ? "" : "يرجى تعبئة هذا الحقل بشكل صحيح";
        if (!fieldValid) valid = false;
      });
      if (!valid) {
        showToast("يرجى مراجعة الحقول المطلوبة");
        form.querySelector(".invalid")?.focus();
        return;
      }
      const data = new FormData(form);
      const message = `طلب جديد - Yas Store\nالاسم: ${data.get("name")}\nDiscord: ${data.get("discord")}\nنوع الطلب: ${data.get("type")}\n\nالرسالة:\n${data.get("message")}`;
      try {
        await copyText(message);
        showToast("تم نسخ الرسالة—الصقها داخل تذكرة ديسكورد");
      } catch (_) {
        showToast("افتح ديسكورد وأرسل تفاصيل طلبك في تذكرة");
      }
      setTimeout(() => window.open(discordUrl, "_blank", "noopener"), 450);
    });
    form.addEventListener("input", event => {
      const field = event.target.closest("input, textarea, select");
      if (!field) return;
      field.classList.remove("invalid");
      const error = field.parentElement.querySelector(".field-error");
      if (error) error.textContent = "";
    });
  }

  document.addEventListener("click", event => {
    const addButton = event.target.closest("[data-add-cart]");
    if (addButton) toggleCartItem(addButton.dataset.addCart);
    const removeButton = event.target.closest("[data-remove-cart]");
    if (removeButton) {
      const cart = getCart().filter(id => id !== removeButton.dataset.removeCart);
      saveCart(cart);
      showToast("تمت إزالة الملف من السلة");
    }
    if (event.target.closest("[data-cart-open]")) openCart();
    if (event.target.closest("[data-cart-close]")) closeCart();
  });

  document.addEventListener("keydown", event => {
    if (event.key === "Escape") closeCart();
  });

  const header = document.getElementById("siteHeader");
  const onScroll = () => header?.classList.toggle("scrolled", window.scrollY > 16);
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  const menuToggle = document.querySelector("[data-menu-toggle]");
  const mainNav = document.getElementById("mainNav");
  menuToggle?.addEventListener("click", () => {
    const open = mainNav.classList.toggle("open");
    menuToggle.setAttribute("aria-expanded", String(open));
  });
  mainNav?.addEventListener("click", () => {
    mainNav.classList.remove("open");
    menuToggle?.setAttribute("aria-expanded", "false");
  });

  document.querySelectorAll("[data-year]").forEach(node => node.textContent = String(new Date().getFullYear()));
  window.YasStore = { cardTemplate, renderCart, showToast, openCart, toggleCartItem, getCart };
  renderFeatured();
  renderCart();
  observeReveals();
  initFaq();
  initContactForm();
})();
