/* =========================================
   RISTORANTE ROSSO — JS
   ========================================= */

// NAV MOBILE TOGGLE
document.addEventListener("DOMContentLoaded", () => {
  const toggle = document.getElementById("nav-toggle");
  const nav    = document.getElementById("site-nav");

  if (toggle && nav) {
    toggle.addEventListener("click", () => {
      nav.classList.toggle("open");
    });

    // Chiudi cliccando fuori
    document.addEventListener("click", (e) => {
      if (!toggle.contains(e.target) && !nav.contains(e.target)) {
        nav.classList.remove("open");
      }
    });
  }
});

// ANNO FOOTER
document.addEventListener("DOMContentLoaded", () => {
  document.querySelectorAll(".footer-year").forEach(el => {
    el.textContent = new Date().getFullYear();
  });
});

// FILTRO MENU
document.addEventListener("DOMContentLoaded", () => {
  const filters = document.querySelectorAll(".filter-btn");
  const items   = document.querySelectorAll(".menu-item");

  if (!filters.length) return;

  filters.forEach(btn => {
    btn.addEventListener("click", () => {
      filters.forEach(b => b.classList.remove("active"));
      btn.classList.add("active");

      const filter = btn.dataset.filter;

      items.forEach(item => {
        const show = filter === "all" || item.dataset.category === filter;
        item.style.display = show ? "grid" : "none";
      });
    });
  });
});

// FADE IN su scroll
document.addEventListener("DOMContentLoaded", () => {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1 });

  document.querySelectorAll(".fade-up").forEach(el => observer.observe(el));
});
