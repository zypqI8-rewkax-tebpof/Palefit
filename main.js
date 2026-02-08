// assets/js/main.js

function fadeInOnScroll() {
  const els = document.querySelectorAll(".fade-up");
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) e.target.classList.add("show");
      });
    },
    { threshold: 0.12 }
  );
  els.forEach((el) => io.observe(el));
}

function renderCatalog(targetId, items, typeLabel) {
  const wrap = document.getElementById(targetId);
  if (!wrap) return;

  wrap.innerHTML = items
    .map(
      (p) => `
    <article class="product fade-up" data-cat="${p.categoria}" data-name="${String(p.nombre).toLowerCase()}">
      <img src="${p.img}" alt="${p.nombre}">
      <div class="product-body">
        <div class="product-top">
          <div>
            <h3>${p.nombre}</h3>
            <div class="note">${p.desc || ""}</div>
          </div>
          <div class="price">${Cart.moneyPYG(p.precio || 0)}</div>
        </div>

        <div class="tags">
          <span class="tag">${p.categoria || ""}</span>
          ${(p.tags || [])
            .map((t) => {
              const low = String(t).toLowerCase();
              const cls = low.includes("nuevo")
                ? "hot"
                : low.includes("veg")
                ? "green"
                : "";
              return `<span class="tag ${cls}">${t}</span>`;
            })
            .join("")}
        </div>

        <div class="product-actions">
          <div class="qty">
            <button type="button" data-dec="${p.id}" aria-label="Disminuir">−</button>
            <span id="qty_${p.id}">1</span>
            <button type="button" data-inc="${p.id}" aria-label="Aumentar">+</button>
          </div>

          <button class="btn btn-primary" type="button" data-add="${p.id}">
            <i class="bi bi-plus-circle"></i> Agregar ${typeLabel}
          </button>
        </div>
      </div>
    </article>
  `
    )
    .join("");

  // handlers qty
  wrap.querySelectorAll("[data-inc]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const id = btn.getAttribute("data-inc");
      const span = document.getElementById(`qty_${id}`);
      const current = parseInt(span.textContent || "1", 10) || 1;
      span.textContent = String(current + 1);
    });
  });

  wrap.querySelectorAll("[data-dec]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const id = btn.getAttribute("data-dec");
      const span = document.getElementById(`qty_${id}`);
      const current = parseInt(span.textContent || "1", 10) || 1;
      span.textContent = String(Math.max(1, current - 1));
    });
  });

  // add to cart
  wrap.querySelectorAll("[data-add]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const id = btn.getAttribute("data-add");
      const qty = parseInt(document.getElementById(`qty_${id}`).textContent || "1", 10) || 1;
      const item = items.find((x) => x.id === id);
      if (!item) return;

      Cart.addToCart(
        { id: item.id, nombre: item.nombre, precio: item.precio, img: item.img },
        qty
      );
    });
  });

  fadeInOnScroll();
}

function setupFilters(catalogId) {
  const chips = document.querySelectorAll(".chip");
  const search = document.getElementById("searchInput");
  const grid = document.getElementById(catalogId);
  if (!grid) return;

  let activeCat = "Todos";

  function apply() {
    const q = (search?.value || "").trim().toLowerCase();
    const cards = grid.querySelectorAll(".product");

    cards.forEach((it) => {
      const cat = it.getAttribute("data-cat");
      const name = it.getAttribute("data-name");

      const okCat = activeCat === "Todos" || cat === activeCat;
      const okText = !q || (name && name.includes(q));

      it.classList.toggle("hidden", !(okCat && okText));
    });
  }

  chips.forEach((ch) => {
    ch.addEventListener("click", () => {
      chips.forEach((x) => x.classList.remove("active"));
      ch.classList.add("active");
      activeCat = ch.getAttribute("data-cat") || "Todos";
      apply();
    });
  });

  if (search) search.addEventListener("input", apply);
  apply();
}

document.addEventListener("DOMContentLoaded", () => {
  fadeInOnScroll();
});