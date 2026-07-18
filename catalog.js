(function () {
  "use strict";
  const root = document.querySelector("[data-product-catalog]");
  if (!root || !window.YasStore) return;

  const products = window.YAS_PRODUCTS || [];
  const search = document.querySelector("[data-product-search]");
  const sort = document.querySelector("[data-product-sort]");
  const count = document.querySelector("[data-results-count]");
  const empty = document.querySelector("[data-empty-state]");
  const tabs = document.querySelector("[data-filter-tabs]");
  let category = new URLSearchParams(location.search).get("category") || "all";
  if (!["all", "scripts", "files"].includes(category)) category = "all";

  function render() {
    const query = (search.value || "").trim().toLowerCase();
    let results = products.filter(product => {
      const matchCategory = category === "all" || product.category === category;
      const searchable = `${product.name} ${product.description} ${product.categoryLabel}`.toLowerCase();
      return matchCategory && searchable.includes(query);
    });
    const mode = sort.value;
    results = results.slice().sort((a, b) => {
      if (mode === "price-asc") return a.price - b.price;
      if (mode === "price-desc") return b.price - a.price;
      if (mode === "name") return a.name.localeCompare(b.name);
      return a.featured - b.featured;
    });
    root.innerHTML = results.map(window.YasStore.cardTemplate).join("");
    count.textContent = String(results.length);
    empty.hidden = results.length > 0;
    window.YasStore.renderCart();
    root.querySelectorAll(".reveal").forEach((item, index) => {
      item.style.transitionDelay = `${Math.min(index, 5) * .04}s`;
      requestAnimationFrame(() => item.classList.add("visible"));
    });
  }

  function syncTabs() {
    tabs.querySelectorAll("[data-filter]").forEach(button => button.classList.toggle("active", button.dataset.filter === category));
  }

  tabs.addEventListener("click", event => {
    const button = event.target.closest("[data-filter]");
    if (!button) return;
    category = button.dataset.filter;
    syncTabs();
    render();
    const url = new URL(location.href);
    if (category === "all") url.searchParams.delete("category"); else url.searchParams.set("category", category);
    history.replaceState({}, "", url);
  });
  search.addEventListener("input", render);
  sort.addEventListener("change", render);
  document.querySelector("[data-reset-filter]")?.addEventListener("click", () => {
    category = "all";
    search.value = "";
    syncTabs();
    render();
  });
  syncTabs();
  render();
})();
