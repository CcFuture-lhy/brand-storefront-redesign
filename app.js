(() => {
  const PRODUCTS = [
    {
      id: 'p1',
      sku: 'KST-LT-01',
      name: 'Alder Linear Brass Pendant',
      category: 'Lighting',
      price: 285,
      stock: 'In stock',
      finishes: ['Brushed Brass', 'Matte Black', 'Aged Bronze'],
      short: 'Precision-milled linear pendant lamp with warm 2700K diffused LED bar.',
      desc: 'Engineered from solid brushed brass with a recessed glare-free acrylic diffuser. Ideal above kitchen islands, dining tables, or executive conference rooms.',
      specs: [['Dimensions', '42 in L × 2.2 in W'], ['Light Output', '1,850 lm · 2700K Warm'], ['Material', 'Solid Brass & Opal Acrylic'], ['Warranty', '5-Year Commercial']],
      svg: `<svg width="140" height="110" viewBox="0 0 160 120" fill="none"><line x1="48" y1="8" x2="48" y2="58" stroke="#182026" stroke-width="2"/><line x1="112" y1="8" x2="112" y2="58" stroke="#182026" stroke-width="2"/><rect x="24" y="58" width="112" height="16" rx="8" fill="#C88A3B"/><rect x="30" y="72" width="100" height="5" rx="2.5" fill="#FFF7E6"/><ellipse cx="80" cy="96" rx="52" ry="8" fill="#C88A3B" fill-opacity="0.16"/></svg>`
    },
    {
      id: 'p2',
      sku: 'KST-HW-04',
      name: 'Knurled Cabinet Pull Set (6-Pack)',
      category: 'Hardware',
      price: 118,
      stock: 'In stock',
      finishes: ['Satin Brass', 'Dark Graphite', 'Brushed Nickel'],
      short: 'Diamond-knurled solid metal bar pulls with heavy tactile grip.',
      desc: 'CNC-machined from solid bar stock with subtle chamfered collars and M4 mounting hardware included for rapid cabinetry upgrades.',
      specs: [['Center-to-Center', '160 mm (6.3 in)'], ['Projection', '34 mm'], ['Material', 'Solid Machined Brass'], ['Pack Size', '6 Pulls + Screws']],
      svg: `<svg width="140" height="110" viewBox="0 0 160 120" fill="none"><rect x="34" y="34" width="92" height="14" rx="7" fill="#182026"/><rect x="44" y="48" width="10" height="18" rx="2" fill="#C88A3B"/><rect x="106" y="48" width="10" height="18" rx="2" fill="#C88A3B"/><rect x="34" y="74" width="92" height="14" rx="7" fill="#C88A3B"/><line x1="48" y1="74" x2="48" y2="88" stroke="#182026" stroke-opacity="0.3"/><line x1="58" y1="74" x2="58" y2="88" stroke="#182026" stroke-opacity="0.3"/><line x1="68" y1="74" x2="68" y2="88" stroke="#182026" stroke-opacity="0.3"/><line x1="78" y1="74" x2="78" y2="88" stroke="#182026" stroke-opacity="0.3"/><line x1="88" y1="74" x2="88" y2="88" stroke="#182026" stroke-opacity="0.3"/><line x1="98" y1="74" x2="98" y2="88" stroke="#182026" stroke-opacity="0.3"/><line x1="108" y1="74" x2="108" y2="88" stroke="#182026" stroke-opacity="0.3"/></svg>`
    },
    {
      id: 'p3',
      sku: 'KST-WS-09',
      name: 'Walnut Acoustic Desk Shelf',
      category: 'Workspace',
      price: 210,
      stock: 'In stock',
      finishes: ['American Walnut', 'Smoked Oak'],
      short: 'Ergonomic monitor riser with concealed wool-felt tray and steel legs.',
      desc: 'Elevates monitors to natural eye level while keeping keyboards, notebooks, and USB docks cleanly tucked beneath.',
      specs: [['Width × Depth', '44 in × 9.5 in'], ['Load Rating', '65 lbs'], ['Material', 'Kiln-Dried Walnut & Steel'], ['Lead Time', 'Ships in 48 hrs']],
      svg: `<svg width="140" height="110" viewBox="0 0 160 120" fill="none"><rect x="20" y="44" width="120" height="16" rx="4" fill="#6D4C3D"/><rect x="32" y="60" width="10" height="32" rx="2" fill="#182026"/><rect x="118" y="60" width="10" height="32" rx="2" fill="#182026"/><rect x="52" y="62" width="56" height="10" rx="3" fill="#C88A3B" fill-opacity="0.45"/></svg>`
    },
    {
      id: 'p4',
      sku: 'KST-ST-12',
      name: 'Modular Cast Ceramic Vessel',
      category: 'Tableware',
      price: 74,
      stock: 'In stock',
      finishes: ['Chalk Matte', 'Slate Charcoal', 'Ochre Clay'],
      short: 'Slip-cast stoneware vessel with glazed interior and architectural rib profile.',
      desc: 'Hand-finished stoneware designed for hospitality tabletops, studio desks, and botanical displays.',
      specs: [['Height × Diameter', '8.2 in × 4.6 in'], ['Waterproof', 'Interior Satin Glaze'], ['Care', 'Dishwasher Safe'], ['Origin', 'Small-Batch Studio']],
      svg: `<svg width="140" height="110" viewBox="0 0 160 120" fill="none"><path d="M56 32h48l6 62a8 8 0 0 1-8 8H58a8 8 0 0 1-8-8l6-62z" fill="#182026"/><ellipse cx="80" cy="32" rx="24" ry="6" fill="#C88A3B"/><line x1="66" y1="42" x2="64" y2="96" stroke="#FFFFFF" stroke-opacity="0.18" stroke-width="2"/><line x1="80" y1="42" x2="80" y2="96" stroke="#FFFFFF" stroke-opacity="0.18" stroke-width="2"/><line x1="94" y1="42" x2="96" y2="96" stroke="#FFFFFF" stroke-opacity="0.18" stroke-width="2"/></svg>`
    },
    {
      id: 'p5',
      sku: 'KST-LT-07',
      name: 'Mercer Wall Sconce Pair',
      category: 'Lighting',
      price: 240,
      stock: 'In stock',
      finishes: ['Brushed Brass', 'Matte Black'],
      short: 'Compact architectural up/down wall sconce rated for damp interiors.',
      desc: 'Delivers balanced indirect ambient glow for hallways, baths, and boutique retail walls.',
      specs: [['Height', '11.5 in'], ['Rating', 'UL Damp Location'], ['Dimmable', 'ELV & TRIAC Compatible'], ['Pack', 'Set of 2']],
      svg: `<svg width="140" height="110" viewBox="0 0 160 120" fill="none"><rect x="44" y="24" width="22" height="72" rx="11" fill="#182026"/><rect x="94" y="24" width="22" height="72" rx="11" fill="#182026"/><circle cx="55" cy="60" r="7" fill="#C88A3B"/><circle cx="105" cy="60" r="7" fill="#C88A3B"/></svg>`
    },
    {
      id: 'p6',
      sku: 'KST-HW-11',
      name: 'Flush Architectural Door Lever',
      category: 'Hardware',
      price: 165,
      stock: 'In stock',
      finishes: ['Aged Bronze', 'Satin Brass'],
      short: 'Concealed-rosette passage lever with silent magnetic latch mechanism.',
      desc: 'Clean minimalist silhouette with zero exposed screws and smooth spring-assisted return.',
      specs: [['Door Thickness', '1.38 in – 1.75 in'], ['Mechanism', 'Magnetic Silent Latch'], ['Material', 'Forged Brass'], ['Function', 'Passage / Privacy']],
      svg: `<svg width="140" height="110" viewBox="0 0 160 120" fill="none"><circle cx="54" cy="60" r="22" fill="#182026"/><rect x="48" y="53" width="76" height="14" rx="7" fill="#C88A3B"/><circle cx="54" cy="60" r="6" fill="#F6F4EF"/></svg>`
    },
    {
      id: 'p7',
      sku: 'KST-WS-14',
      name: 'Anodized Aluminum Catchall Tray',
      category: 'Workspace',
      price: 68,
      stock: 'In stock',
      finishes: ['Slate Black', 'Champagne Gold'],
      short: 'Milled desk valet tray with cork base to keep daily essentials organized.',
      desc: 'Carved from a single block of aerospace-grade aluminum with soft interior radii for keys, pens, and earbuds.',
      specs: [['Dimensions', '9.2 in × 4.5 in'], ['Base', 'Natural Portuguese Cork'], ['Finish', 'Bead-Blasted Anodized'], ['Weight', '1.1 lbs']],
      svg: `<svg width="140" height="110" viewBox="0 0 160 120" fill="none"><rect x="24" y="40" width="112" height="44" rx="10" fill="#182026"/><rect x="34" y="48" width="92" height="28" rx="6" fill="#2A353E" stroke="#C88A3B" stroke-width="1.5"/></svg>`
    },
    {
      id: 'p8',
      sku: 'KST-ST-19',
      name: 'Double-Wall Espresso Tumbler Set',
      category: 'Tableware',
      price: 54,
      stock: 'Low stock',
      finishes: ['Spruce Glaze', 'Warm Alabaster'],
      short: 'Heat-retaining double-walled porcelain cups for espresso and cortados.',
      desc: 'Cool to the touch on the outside while maintaining ideal serving temperature without handles.',
      specs: [['Capacity', '6 oz (180 ml)'], ['Set Size', 'Set of 2 Cups'], ['Material', 'High-Fire Porcelain'], ['Care', 'Microwave & Dishwasher Safe']],
      svg: `<svg width="140" height="110" viewBox="0 0 160 120" fill="none"><rect x="34" y="36" width="38" height="48" rx="8" fill="#2A5C4A"/><rect x="88" y="36" width="38" height="48" rx="8" fill="#C88A3B"/><ellipse cx="53" cy="36" rx="19" ry="5" fill="#182026"/><ellipse cx="107" cy="36" rx="19" ry="5" fill="#182026"/></svg>`
    }
  ];

  let activeView = 'home';
  let activeCategory = 'All';
  let activeProductId = PRODUCTS[0].id;
  let activeFinish = PRODUCTS[0].finishes[0];
  let bag = [];

  function toast(msg) {
    const stack = document.getElementById('toastStack');
    const el = document.createElement('div');
    el.className = 'toast';
    el.textContent = msg;
    stack.appendChild(el);
    setTimeout(() => {
      el.style.opacity = '0';
      el.style.transition = 'opacity 0.25s ease';
      setTimeout(() => el.remove(), 260);
    }, 3600);
  }

  function showView(view) {
    activeView = view;
    document.querySelectorAll('.page-view').forEach(v => v.classList.toggle('active', v.id === `view-${view}`));
    document.querySelectorAll('.nav-link').forEach(btn => {
      const target = view === 'pdp' ? 'catalog' : view;
      btn.classList.toggle('active', btn.dataset.nav === target);
    });
    window.scrollTo({ top: 0, behavior: 'instant' });
  }

  function openPdp(productId) {
    const prod = PRODUCTS.find(p => p.id === productId) || PRODUCTS[0];
    activeProductId = prod.id;
    activeFinish = prod.finishes[0];
    renderPdp();
    showView('pdp');
  }

  function productCardHtml(p) {
    return `
      <article class="product-card" data-pid="${p.id}">
        <div class="product-thumb">${p.svg}</div>
        <div class="product-body">
          <span class="product-cat">${p.category} &middot; ${p.sku}</span>
          <h3 class="product-title">${p.name}</h3>
          <p class="product-desc">${p.short}</p>
          <div class="product-foot">
            <span class="product-price">$${p.price.toFixed(2)}</span>
            <span class="stock-dot">${p.stock}</span>
          </div>
        </div>
      </article>
    `;
  }

  function bindProductCards(container) {
    container.querySelectorAll('.product-card').forEach(card => {
      card.addEventListener('click', () => openPdp(card.dataset.pid));
    });
  }

  function renderHome() {
    const heroProd = PRODUCTS[0];
    const heroCard = document.getElementById('heroFeaturedCard');
    heroCard.innerHTML = `
      <div style="display:flex;justify-content:space-between;align-items:center;gap:14px;flex-wrap:wrap;">
        <div>
          <span class="mini-kicker">Featured Product Detail Study</span>
          <div style="font-family:var(--display);font-size:21px;font-weight:600;margin-bottom:4px;">${heroProd.name}</div>
          <div style="font-size:13.5px;color:var(--ink-muted);margin-bottom:10px;">$${heroProd.price.toFixed(2)} &middot; 3 Finishes Available</div>
          <span style="font-size:13px;font-weight:700;text-decoration:underline;">Inspect Product Page &rarr;</span>
        </div>
        <div>${heroProd.svg}</div>
      </div>
    `;
    heroCard.onclick = () => openPdp(heroProd.id);

    const grid = document.getElementById('homeFeaturedGrid');
    grid.innerHTML = PRODUCTS.slice(0, 4).map(productCardHtml).join('');
    bindProductCards(grid);
  }

  function renderCatalog() {
    const cats = ['All', 'Lighting', 'Hardware', 'Workspace', 'Tableware'];
    const pills = document.getElementById('catPills');
    pills.innerHTML = cats.map(c => `
      <button class="cat-pill ${c === activeCategory ? 'active' : ''}" data-cat="${c}" type="button">${c}</button>
    `).join('');

    pills.querySelectorAll('.cat-pill').forEach(btn => {
      btn.addEventListener('click', () => {
        activeCategory = btn.dataset.cat;
        renderCatalog();
      });
    });

    const q = document.getElementById('catSearch').value.trim().toLowerCase();
    const sort = document.getElementById('catSort').value;

    let list = PRODUCTS.filter(p => {
      if (activeCategory !== 'All' && p.category !== activeCategory) return false;
      if (q) {
        const hay = `${p.name} ${p.sku} ${p.category} ${p.short} ${p.finishes.join(' ')}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    if (sort === 'price-asc') list = [...list].sort((a, b) => a.price - b.price);
    if (sort === 'price-desc') list = [...list].sort((a, b) => b.price - a.price);

    document.getElementById('catalogCount').textContent = `${list.length} of ${PRODUCTS.length} products`;
    const grid = document.getElementById('catalogGrid');
    grid.innerHTML = list.length
      ? list.map(productCardHtml).join('')
      : `<div style="grid-column:1/-1;background:#fff;border:1px solid var(--border);border-radius:8px;padding:28px;text-align:center;color:var(--ink-muted);">No matching products found. Try clearing your search filter.</div>`;
    bindProductCards(grid);
  }

  function renderPdp() {
    const p = PRODUCTS.find(x => x.id === activeProductId) || PRODUCTS[0];
    const container = document.getElementById('pdpContainer');
    container.innerHTML = `
      <div class="pdp-gallery">${p.svg.replace('width="140" height="110"', 'width="260" height="200"')}</div>
      <div class="pdp-info">
        <span class="product-cat">${p.category} &middot; ${p.stock}</span>
        <h1>${p.name}</h1>
        <div class="pdp-price-line">
          <span class="pdp-price">$${p.price.toFixed(2)}</span>
          <span class="pdp-sku">SKU: ${p.sku}</span>
        </div>
        <p style="margin:0;color:var(--ink-muted);">${p.desc}</p>

        <div class="variant-group">
          <span class="variant-label">Finish: ${activeFinish}</span>
          <div class="variant-pills">
            ${p.finishes.map(f => `<button class="variant-btn ${f === activeFinish ? 'active' : ''}" data-finish="${f}" type="button">${f}</button>`).join('')}
          </div>
        </div>

        <div class="pdp-actions">
          <button id="addToBagBtn" class="btn-dark" type="button">Add to Inquiry Bag</button>
          <button id="askQuestionBtn" class="btn-outline" type="button">Ask About Bulk Pricing</button>
        </div>

        <table class="spec-table">
          <tbody>
            ${p.specs.map(([k, v]) => `<tr><td>${k}</td><td>${v}</td></tr>`).join('')}
          </tbody>
        </table>
      </div>
    `;

    container.querySelectorAll('.variant-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        activeFinish = btn.dataset.finish;
        renderPdp();
      });
    });

    document.getElementById('addToBagBtn').addEventListener('click', () => {
      bag.push({ id: p.id, name: p.name, finish: activeFinish, price: p.price });
      renderBag();
      toast(`Added ${p.name} (${activeFinish}) to Inquiry Bag`);
    });

    document.getElementById('askQuestionBtn').addEventListener('click', () => {
      document.getElementById('contactMsg').value = `Hi team, I would like bulk pricing and lead-time details for ${p.name} (${p.sku}, ${activeFinish}).`;
      showView('contact');
    });

    const related = PRODUCTS.filter(x => x.id !== p.id).slice(0, 4);
    const relGrid = document.getElementById('relatedGrid');
    relGrid.innerHTML = related.map(productCardHtml).join('');
    bindProductCards(relGrid);
  }

  function renderBag() {
    document.getElementById('cartCount').textContent = bag.length;
    const body = document.getElementById('bagItems');
    const total = bag.reduce((s, x) => s + x.price, 0);
    document.getElementById('bagTotal').textContent = `$${total.toFixed(2)}`;

    if (bag.length === 0) {
      body.innerHTML = `<p style="color:var(--ink-muted);text-align:center;margin-top:32px;">Your inquiry bag is empty. Browse products to add items for a custom quote.</p>`;
      return;
    }

    body.innerHTML = bag.map((item, idx) => `
      <div class="bag-item">
        <div>
          <strong style="display:block;font-size:14px;">${item.name}</strong>
          <span style="font-size:12px;color:var(--ink-muted);">${item.finish} &middot; $${item.price.toFixed(2)}</span>
        </div>
        <button class="icon-btn remove-bag-btn" data-idx="${idx}" type="button" aria-label="Remove">&times;</button>
      </div>
    `).join('');

    body.querySelectorAll('.remove-bag-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        bag.splice(Number(btn.dataset.idx), 1);
        renderBag();
      });
    });
  }

  // Navigation wiring
  document.querySelectorAll('[data-nav]').forEach(el => {
    el.addEventListener('click', (e) => {
      e.preventDefault();
      showView(el.dataset.nav);
    });
  });

  document.getElementById('pdpBackBtn').addEventListener('click', () => showView('catalog'));
  document.getElementById('catSearch').addEventListener('input', renderCatalog);
  document.getElementById('catSort').addEventListener('change', renderCatalog);

  document.getElementById('cartBtn').addEventListener('click', () => {
    document.getElementById('bagBackdrop').classList.remove('hidden');
  });
  document.getElementById('closeBagBtn').addEventListener('click', () => {
    document.getElementById('bagBackdrop').classList.add('hidden');
  });

  document.getElementById('bagToContactBtn').addEventListener('click', () => {
    document.getElementById('bagBackdrop').classList.add('hidden');
    if (bag.length) {
      const summary = bag.map(i => `- ${i.name} (${i.finish})`).join('\n');
      document.getElementById('contactMsg').value = `Hi team, please share pricing and availability for:\n${summary}`;
    }
    showView('contact');
  });

  document.getElementById('contactForm').addEventListener('submit', (e) => {
    e.preventDefault();
    e.target.reset();
    toast('Message received! Our product specialist will respond within 1 business day.');
  });

  renderHome();
  renderCatalog();
  renderBag();
})();
