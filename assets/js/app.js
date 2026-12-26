/* ==========================================================================
   RD JEWELLERS — Brand Identity & Catalogue Showcase Engine
   No e-commerce cart, prices, or reviews — Pure Brand Showcase & Viewing
   ========================================================================== */

(function () {
  "use strict";

  const catalog = window.RD_CATALOG || { products: [], heroSlides: [], categories: [], craftPillars: [] };
  const getProductById = (id) => catalog.products.find((p) => p.id === id);

  /* ---- Toast Notification ---- */
  function showToast(message) {
    let toast = document.getElementById("rdToast");
    if (!toast) {
      toast = document.createElement("div");
      toast.id = "rdToast";
      toast.className = "toast";
      document.body.appendChild(toast);
    }
    toast.textContent = message;
    toast.classList.add("show");
    clearTimeout(toast._timer);
    toast._timer = setTimeout(() => {
      toast.classList.remove("show");
    }, 3000);
  }

  function getModelPosition(product) {
    if (product && product.modelPosition) return product.modelPosition;
    if (product && product.modelImage && product.modelImage.includes("hero-")) return "70% 18%";
    return "center 18%";
  }

  /* ---- Shared Showcase Card Template (Zero Price, Zero Cart, Zero Reviews) ---- */
  function createProductCardHTML(product, options = {}) {
    const hasAlternate = Boolean(product.modelImage && product.modelImage !== product.image);
    const modelFirst = Boolean(options.modelFirst) && hasAlternate;
    const primarySrc = modelFirst ? product.modelImage : product.image;
    const hoverSrc = modelFirst ? product.image : product.modelImage;
    const modelPos = getModelPosition(product);
    const primaryPos = modelFirst ? `object-position: ${modelPos};` : "object-position: center center;";
    const hoverPos = modelFirst ? "object-position: center center;" : `object-position: ${modelPos};`;
    const hintText = modelFirst ? "Hover: Studio Detail" : "Hover: On Model";

    const containClass = product.containFit ? " product-media--contain" : "";
    const imgFitStyle = product.containFit ? " object-fit: contain;" : "";

    return `
      <article class="product-card" data-product-id="${product.id}">
        <div class="product-media${containClass}">
          <div class="product-badges">
            <span class="badge-pill ${product.metal}">${product.metalLabel}</span>
            ${product.badge ? `<span class="badge-pill">${product.badge}</span>` : ""}
          </div>
          <a href="product.html?id=${product.id}">
            <img class="primary-img" style="${primaryPos}${imgFitStyle}" src="${primarySrc}" alt="${product.name}" loading="lazy">
            ${hasAlternate ? `<img class="model-hover" style="${hoverPos}" src="${hoverSrc}" alt="${product.name} alternate view" loading="lazy">` : ""}
          </a>
          ${hasAlternate ? `<span class="model-pill-hint">${hintText}</span>` : ""}
          <div class="quick-actions-bar">
            <button type="button" class="btn btn-outline-light" style="background: rgba(255,253,248,0.94); color: #2a1014; border-color: transparent;" data-quick-view="${product.id}">Quick Preview</button>
            <a href="product.html?id=${product.id}" class="btn btn-primary">View Details</a>
          </div>
        </div>
        <div class="product-info">
          <div class="product-meta-row">
            <span>${product.category}</span>
            <span>${product.occasion}</span>
          </div>
          <a class="product-title" href="product.html?id=${product.id}">${product.name}</a>
          <div class="product-purity">${product.purity} • ${product.weightGrams}</div>
          <div class="product-craft-row">
            <span>${product.certification}</span>
            <a href="product.html?id=${product.id}" class="text-link" style="font-size:0.78rem;">Inspect Piece →</a>
          </div>
          <div class="product-mobile-actions">
            <button type="button" class="btn btn-outline btn-sm" data-quick-view="${product.id}">Quick Preview</button>
            <a href="product.html?id=${product.id}" class="btn btn-primary btn-sm">View Details</a>
          </div>
        </div>
      </article>
    `;
  }

  /* ---- Inject Global Header & Footer + Modals ---- */
  function renderGlobalChrome(activePage) {
    const headerSlot = document.getElementById("siteHeaderSlot");
    if (headerSlot) {
      headerSlot.innerHTML = `
        <div class="announcement-bar">
          <span class="ann-brand"><span class="ann-gold">R. D. JEWELLERS</span> &bull; </span><span class="ann-pillars">Trust &bull; Purity &bull; Elegance &bull; </span><span class="ann-motto"><span class="ann-gold">&ldquo;Because Every Detail Deserves to Shine&rdquo;</span></span><span class="ann-city"> &bull; Rajkot</span>
        </div>
        <header class="site-header" id="siteHeader">
          <div class="container header-inner">
            <button type="button" class="icon-btn mobile-menu-btn" id="openMobileNav" aria-label="Open menu">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="18" x2="21" y2="18"/></svg>
            </button>
            <nav class="nav-group nav-left" aria-label="Primary Navigation Left">
              <div class="nav-item"><a href="catalogue.html?filter=latest" class="nav-link">Latest</a></div>
              <div class="nav-item"><a href="catalogue.html?metal=gold" class="nav-link">Gold</a></div>
              <div class="nav-item"><a href="catalogue.html?metal=silver" class="nav-link">Silver</a></div>
              <div class="nav-item"><a href="catalogue.html?metal=diamond" class="nav-link">Diamonds</a></div>
              <div class="nav-item"><a href="mens-kids.html" class="nav-link ${activePage === "mens-kids" ? "active" : ""}">Men &amp; Kids</a></div>
            </nav>
            <a href="index.html" class="brand-logo header-brand-center" aria-label="R. D. Jewellers Home">
              <img src="rd-logo-header.png" alt="R. D. Jewellers" class="header-crest-img" width="864" height="848">
            </a>
            <div class="header-right-slot">
              <nav class="nav-group nav-right" aria-label="Primary Navigation Right">
                <div class="nav-item">
                  <a href="catalogue.html" class="nav-link ${activePage === "catalogue" ? "active" : ""}">Catalogue</a>
                  <div class="mega-dropdown">
                    <div class="mega-col">
                      <h4>Precious Metals</h4>
                      <a href="catalogue.html?filter=latest">New &amp; Latest Arrivals</a>
                      <a href="catalogue.html?metal=gold">22K & 18K Hallmarked Gold</a>
                      <a href="catalogue.html?metal=silver">925 Sterling Silver & Vermeil</a>
                      <a href="catalogue.html?metal=diamond">IGI Certified Natural Diamonds</a>
                      <a href="catalogue.html?occasion=Bridal">Royal Bridal Trousseau</a>
                    </div>
                    <div class="mega-col">
                      <h4>Jewellery Categories</h4>
                      <a href="catalogue.html?category=Necklaces">Necklaces & Chokers</a>
                      <a href="catalogue.html?category=Rings">Solitaire & Band Rings</a>
                      <a href="catalogue.html?category=Earrings">Jhumkas, Drops & Hoops</a>
                      <a href="catalogue.html?category=Bangles%20%26%20Bracelets">Kadas & Bracelets</a>
                      <a href="mens-kids.html">Men's &amp; Kids' Jewellery</a>
                    </div>
                  </div>
                </div>
                <div class="nav-item"><a href="bespoke.html" class="nav-link ${activePage === "bespoke" ? "active" : ""}">Bespoke</a></div>
                <div class="nav-item"><a href="about.html" class="nav-link ${activePage === "about" ? "active" : ""}">About</a></div>
                <div class="nav-item"><a href="contact.html" class="nav-link ${activePage === "contact" ? "active" : ""}">Contact</a></div>
              </nav>
              <div class="header-actions">
                <div class="header-search">
                  <input type="search" id="globalSearchInput" placeholder="Search..." autocomplete="off" aria-label="Search catalogue">
                  <span class="search-icon">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>
                  </span>
                  <div class="search-results-dropdown" id="globalSearchResults"></div>
                </div>
                <a href="tel:9998403173" class="btn btn-primary btn-sm header-cta">Call Now</a>
              </div>
            </div>
          </div>
        </header>
      `;
    }

    const footerSlot = document.getElementById("siteFooterSlot");
    if (footerSlot) {
      footerSlot.innerHTML = `
        <footer class="site-footer">
          <div class="container">
            <div class="footer-grid">
              <div class="footer-col">
                <a href="index.html" class="brand-logo" style="margin-bottom: 16px;">
                  <img src="rd-mark.png" alt="R. D. Jewellers" class="brand-monogram-img" width="44" height="44">
                  <span class="brand-text">
                    <span class="brand-name" style="color: #fff;">R. D. JEWELLERS</span>
                    <span class="brand-tagline" style="color: var(--gold-light);">Trust • Purity • Elegance</span>
                  </span>
                </a>
                <p style="font-size: 0.9rem; max-width: 36ch; line-height: 1.7; margin-bottom: 14px;">
                  &ldquo;Because Every Detail Deserves to Shine&rdquo; &mdash; All Kind of Gold, Silver &amp; Diamond Jewellery crafted in Rajkot with timeless artistry and assured hallmark quality.
                </p>
                <p style="font-size: 0.82rem; color: rgba(250, 248, 245, 0.78); line-height: 1.6; margin-bottom: 10px;">
                  <strong style="color: var(--gold-light);">SHASHWAT WORLD</strong>, The Commercial Space, Shop No. 1, Shiv Bhawani Chowk, Kothariya Main Road, Kothariya, Rajkot - 360004
                </p>
                <div class="footer-contact-list">
                  <span class="footer-contact-line">Mihir V. Gadhiya: <a href="tel:9998403173">+91 9998403173</a></span>
                  <span class="footer-contact-line">Kalpesh R. Rangani: <a href="tel:9998403174">+91 9998403174</a></span>
                </div>
              </div>
              <div class="footer-col">
                <h4>Precious Metals</h4>
                <ul>
                  <li><a href="catalogue.html?metal=gold">22K & 18K Gold</a></li>
                  <li><a href="catalogue.html?metal=silver">925 Sterling Silver</a></li>
                  <li><a href="catalogue.html?metal=diamond">Certified Diamonds</a></li>
                  <li><a href="catalogue.html?occasion=Bridal">Bridal Trousseau</a></li>
                  <li><a href="catalogue.html?occasion=Gifting">Milestone Creations</a></li>
                </ul>
              </div>
              <div class="footer-col">
                <h4>Categories</h4>
                <ul>
                  <li><a href="catalogue.html?category=Necklaces">Necklaces & Chokers</a></li>
                  <li><a href="catalogue.html?category=Rings">Solitaire & Band Rings</a></li>
                  <li><a href="catalogue.html?category=Earrings">Jhumkas & Hoops</a></li>
                  <li><a href="catalogue.html?category=Bangles%20%26%20Bracelets">Kadas & Bracelets</a></li>
                  <li><a href="mens-kids.html">Men's &amp; Kids' Jewellery</a></li>
                </ul>
              </div>
              <div class="footer-col">
                <h4>R. D. Jewellers</h4>
                <ul>
                  <li><a href="catalogue.html?filter=latest">New &amp; Latest Arrivals</a></li>
                  <li><a href="bespoke.html">Bespoke &amp; Gold Exchange</a></li>
                  <li><a href="about.html">About Us</a></li>
                  <li><a href="contact.html">Contact Us</a></li>
                  <li><a href="privacy.html">Privacy Policy &amp; Terms</a></li>
                </ul>
              </div>
            </div>
            <div class="footer-bottom">
              <span>© ${new Date().getFullYear()} R. D. Jewellers &bull; <a href="privacy.html" style="text-decoration: underline; color: var(--gold-light);">Privacy Policy</a></span>
              <a href="https://shyamsoftware.com" target="_blank" rel="noopener" class="powered-by">
                <span>Created by</span>
                <img src="assets/images/shyam.png" alt="Shyam Software Logo" width="128" height="128">
                <strong><span class="brand-shyam">Shyam</span> <span class="brand-software">Software</span></strong>
              </a>
            </div>
          </div>
        </footer>
      `;
    }

    const yearSpan = document.getElementById("copyrightYear");
    if (yearSpan) yearSpan.textContent = String(new Date().getFullYear());

    if (!document.getElementById("rdChromeOverlays")) {
      const overlayRoot = document.createElement("div");
      overlayRoot.id = "rdChromeOverlays";
      overlayRoot.innerHTML = `
        <div class="drawer-backdrop" id="drawerBackdrop"></div>

        <!-- Mobile Navigation Drawer -->
        <aside class="mobile-nav-drawer" id="mobileNavDrawer" aria-label="Mobile Navigation">
          <div style="display:flex; justify-content:space-between; align-items:center; gap:8px; padding-bottom:10px; margin-bottom:2px; border-bottom:1px solid var(--border-subtle);">
            <a href="index.html" style="display:flex; align-items:center; gap:10px; min-width:0;">
              <img src="rd-logo-header.png" alt="R. D. Jewellers" width="864" height="848" style="height:38px; width:auto; object-fit:contain; flex-shrink:0; filter:drop-shadow(0 1px 4px rgba(61, 9, 18, 0.14));">
              <span class="brand-text" style="min-width:0;">
                <span class="brand-name" style="font-size:0.92rem; letter-spacing:0.08em; white-space:nowrap;">R. D. JEWELLERS</span>
                <span class="brand-tagline" style="font-size:0.53rem; letter-spacing:0.12em; margin-top:4px; white-space:nowrap;">Trust &bull; Purity &bull; Elegance</span>
              </span>
            </a>
            <button type="button" class="icon-btn" id="closeMobileNav" aria-label="Close menu" style="flex-shrink:0;">✕</button>
          </div>
          <a href="index.html" class="nav-link">Home</a>
          <a href="catalogue.html?filter=latest" class="nav-link">New &amp; Latest Arrivals</a>
          <a href="catalogue.html" class="nav-link">Full Catalogue</a>
          <a href="catalogue.html?metal=gold" class="nav-link">22K & 18K Gold</a>
          <a href="catalogue.html?metal=silver" class="nav-link">925 Sterling Silver</a>
          <a href="catalogue.html?metal=diamond" class="nav-link">Certified Diamonds</a>
          <a href="mens-kids.html" class="nav-link">Men's &amp; Kids' Jewellery</a>
          <a href="bespoke.html" class="nav-link">Bespoke &amp; Gold Exchange</a>
          <a href="about.html" class="nav-link">About Us</a>
          <a href="contact.html" class="nav-link">Contact Us</a>
          <div class="drawer-footer">
            <a href="https://shyamsoftware.com" target="_blank" rel="noopener" class="drawer-powered-by">
              <span>Created by</span>
              <img src="assets/images/shyam.png" alt="Shyam Software Logo" width="128" height="128">
              <strong><span class="brand-shyam">Shyam</span> <span class="brand-software">Software</span></strong>
            </a>
          </div>
        </aside>

        <!-- Quick Preview Modal (Showcase Only) -->
        <div class="modal" id="quickViewModal" aria-hidden="true">
          <div class="modal-card">
            <button type="button" class="modal-close" id="closeQuickView" aria-label="Close quick preview">✕</button>
            <div id="quickViewContent"></div>
          </div>
        </div>
      `;
      document.body.appendChild(overlayRoot);
    }

    bindGlobalEvents();
  }

  function closeAllOverlays() {
    document.getElementById("drawerBackdrop")?.classList.remove("open");
    document.getElementById("mobileNavDrawer")?.classList.remove("open");
    const qvModal = document.getElementById("quickViewModal");
    if (qvModal) {
      qvModal.classList.remove("open");
      qvModal.setAttribute("aria-hidden", "true");
    }
    document.getElementById("filterSidebar")?.classList.remove("open");
    const filterTrigger = document.getElementById("openFiltersBtn");
    if (filterTrigger) filterTrigger.setAttribute("aria-expanded", "false");
    document.body.style.overflow = "";
  }

  /* ---- Quick Preview Modal (Studio / Model View + Showroom Viewing Link) ---- */
  function openQuickView(productId) {
    const p = getProductById(productId);
    const modal = document.getElementById("quickViewModal");
    const content = document.getElementById("quickViewContent");
    if (!p || !modal || !content) return;

    const hasAlternate = Boolean(p.modelImage && p.modelImage !== p.image);
    const qvFit = p.containFit ? "contain" : "cover";
    const qvBg = p.containFit ? "linear-gradient(180deg, #f7f1e5 0%, #eee4d2 100%)" : "var(--bg-warm)";

    content.innerHTML = `
      <div class="quickview-grid">
        <div>
          <div style="border-radius:var(--radius-md); overflow:hidden; background:${qvBg}; aspect-ratio:1/1.05; margin-bottom:10px;">
            <img id="qvMainImg" src="${p.image}" alt="${p.name}" style="width:100%; height:100%; object-fit:${qvFit};">
          </div>
          ${hasAlternate ? `
          <div style="display:flex; gap:8px;">
            <button type="button" id="qvShowProduct" class="btn btn-primary btn-sm" style="flex:1;">Studio Close-Up</button>
            <button type="button" id="qvShowModel" class="btn btn-outline btn-sm" style="flex:1;">View On Model</button>
          </div>` : ""}
        </div>
        <div>
          <span class="eyebrow">${p.purity}</span>
          <h2 style="font-family:var(--font-serif); font-size:1.95rem; line-height:1.15; margin:8px 0;">${p.name}</h2>
          <div style="display:flex; align-items:center; gap:12px; flex-wrap:wrap; margin-bottom:14px; font-size:0.84rem; color:var(--ink-secondary);">
            <span>Design Code: <strong>${p.sku}</strong></span>
            <span>•</span>
            <span>Weight: <strong>${p.weightGrams}</strong></span>
          </div>
          <p style="font-size:0.92rem; color:var(--ink-secondary); margin-bottom:16px;">${p.description}</p>
          <div style="margin-bottom:14px;">
            <div style="font-size:0.76rem; font-weight:700; text-transform:uppercase; letter-spacing:0.08em; color:var(--ink-muted);">Available Metal Finishes</div>
            <div class="option-chips">
              ${p.finishes.map((f, i) => `<span class="option-chip ${i === 0 ? "active" : ""}">${f}</span>`).join("")}
            </div>
          </div>
          <div style="margin-bottom:20px;">
            <div style="font-size:0.76rem; font-weight:700; text-transform:uppercase; letter-spacing:0.08em; color:var(--ink-muted);">Crafted Proportions</div>
            <div class="option-chips">
              ${p.sizes.map((s, i) => `<span class="option-chip ${i === 0 ? "active" : ""}">${s}</span>`).join("")}
            </div>
          </div>
          <div class="qv-cta-row">
            <a href="contact.html?piece=${encodeURIComponent(p.name + " (" + p.sku + ")")}" class="btn btn-primary">Request Showroom Viewing</a>
            <a href="product.html?id=${p.id}" class="btn btn-outline">Full Dossier</a>
          </div>
        </div>
      </div>
    `;

    document.getElementById("drawerBackdrop")?.classList.add("open");
    modal.classList.add("open");
    modal.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";

    const mainImg = document.getElementById("qvMainImg");
    const btnStudio = document.getElementById("qvShowProduct");
    const btnModel = document.getElementById("qvShowModel");

    btnStudio?.addEventListener("click", () => {
      mainImg.src = p.image;
      mainImg.style.objectFit = qvFit;
      mainImg.style.objectPosition = "center center";
      btnStudio.className = "btn btn-primary btn-sm";
      btnModel.className = "btn btn-outline btn-sm";
    });
    btnModel?.addEventListener("click", () => {
      mainImg.src = p.modelImage;
      mainImg.style.objectFit = "cover";
      mainImg.style.objectPosition = getModelPosition(p);
      btnModel.className = "btn btn-primary btn-sm";
      btnStudio.className = "btn btn-outline btn-sm";
    });
  }

  /* ---- Global Event Delegation ---- */
  function bindGlobalEvents() {
    window.addEventListener("scroll", () => {
      document.getElementById("siteHeader")?.classList.toggle("scrolled", window.scrollY > 12);
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        closeAllOverlays();
      }
    });

    document.addEventListener("click", (e) => {
      const target = e.target;

      if (target.closest("#openMobileNav")) {
        closeAllOverlays();
        document.getElementById("drawerBackdrop")?.classList.add("open");
        document.getElementById("mobileNavDrawer")?.classList.add("open");
        document.body.style.overflow = "hidden";
        return;
      }
      if (
        target.id === "drawerBackdrop" ||
        target.id === "closeMobileNav" ||
        target.id === "closeQuickView"
      ) {
        closeAllOverlays();
        return;
      }

      const qvBtn = target.closest("[data-quick-view]");
      if (qvBtn) {
        openQuickView(qvBtn.getAttribute("data-quick-view"));
        return;
      }

      if (!target.closest(".header-search")) {
        document.getElementById("globalSearchResults")?.classList.remove("open");
      }
    });

    /* Live Header Search */
    const searchInput = document.getElementById("globalSearchInput");
    const searchDropdown = document.getElementById("globalSearchResults");
    if (searchInput && searchDropdown) {
      searchInput.addEventListener("input", () => {
        const q = searchInput.value.trim().toLowerCase();
        if (!q) {
          searchDropdown.classList.remove("open");
          searchDropdown.innerHTML = "";
          return;
        }
        const matches = catalog.products
          .filter(
            (p) =>
              p.name.toLowerCase().includes(q) ||
              p.metalLabel.toLowerCase().includes(q) ||
              p.category.toLowerCase().includes(q) ||
              p.purity.toLowerCase().includes(q) ||
              p.sku.toLowerCase().includes(q)
          )
          .slice(0, 6);

        if (matches.length === 0) {
          searchDropdown.innerHTML = `<div style="padding:14px; font-size:0.85rem; color:var(--ink-muted);">No matching Gold, Silver, or Diamond designs found.</div>`;
        } else {
          searchDropdown.innerHTML = matches
            .map(
              (p) => `
              <a href="product.html?id=${p.id}" class="search-result-item">
                <img src="${p.image}" alt="${p.name}">
                <div>
                  <div style="font-size:0.86rem; font-weight:600;">${p.name}</div>
                  <div style="font-size:0.75rem; color:var(--ink-muted);">${p.purity} • ${p.weightGrams}</div>
                </div>
              </a>
            `
            )
            .join("");
        }
        searchDropdown.classList.add("open");
      });
    }
  }

  window.RD_APP = {
    renderGlobalChrome,
    createProductCardHTML,
    openQuickView,
    showToast,
    getProductById,
    getModelPosition
  };
})();
