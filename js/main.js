/* ==========================================================================
   Ganga Overseas — Interactive Catalog, Specifications & Export Quote System
   ========================================================================== */

const EXPORT_EMAIL = "gangaoverseas7@gmail.com";

const PRODUCTS = [
  {
    id: "rudraksha-mala",
    name: "Rudraksha Mala",
    category: "malas",
    badge: "Export Best Seller",
    origin: "Rishikesh & Nepal Origin",
    image: "assets/images/rudraksha-mala.jpg",
    shortDesc:
      "Authentic 108-bead 5-Mukhi Rudraksha prayer malas hand-knotted with silk tassels. Ideal for japa meditation, yoga studios, and spiritual retail.",
    beadInfo: "108 + 1 Guru Bead (6–10mm)",
    moq: "50 Pieces",
    specs: {
      Material: "Natural 5-Mukhi Elaeocarpus Ganitrus Seeds",
      "Bead Count": "108 Beads + 1 Sumeru Bead",
      "Bead Sizes": "6mm, 7mm, 8mm, 10mm (Customizable)",
      Knotting: "Traditional Hand-Knotted Silk / Nylon Thread",
      Packaging: "Organic Cotton Pouch or Velvet Gift Box",
      "Minimum Order": "50 Pieces (Mixed sizes available)",
    },
  },
  {
    id: "tulsi-mala",
    name: "Tulsi Mala",
    category: "malas",
    badge: "100% Sacred Wood",
    origin: "Vrindavan Craft",
    image: "assets/images/tulsi-mala.jpg",
    shortDesc:
      "Pure Vrindavan Shyam & Rama Tulsi (holy basil) wood malas with soothing aromatic character, smooth hand-turned beads, and traditional knotting.",
    beadInfo: "108 Hand-Turned Beads",
    moq: "100 Pieces",
    specs: {
      Material: "Authentic Vrindavan Rama & Shyam Tulsi Wood",
      "Bead Count": "108 Beads + 1 Guru Bead",
      "Finish": "Unpolished Natural Matte / Light Beeswax",
      "Variants": "Single-strand Neck Mala & Japa Mala",
      Packaging: "Unbleached Cotton Drawstring Bag",
      "Minimum Order": "100 Pieces",
    },
  },
  {
    id: "jap-mala",
    name: "Jap Mala",
    category: "malas",
    badge: "Meditation Grade",
    origin: "Varanasi & Haridwar",
    image: "assets/images/jap-mala.jpg",
    shortDesc:
      "Traditional mantra-counting Jap Malas crafted in sandalwood, rosewood, and lotus seed—paired with cotton Gomukhi chanting bags on request.",
    beadInfo: "Sandalwood / Lotus Seed",
    moq: "50 Pieces",
    specs: {
      Material: "Sandalwood, Rosewood, Kamal Gatta (Lotus Seed)",
      "Bead Count": "108 + 1 Traditional Sumeru",
      "Thread & Tassel": "Hand-spun Saffron / Gold Silk Tassel",
      "Add-on Option": "Organic Cotton Gomukhi Mala Bag",
      Packaging: "Individual Poly-free Kraft or Wooden Box",
      "Minimum Order": "50 Pieces",
    },
  },
  {
    id: "puja-aasan",
    name: "Puja Aasan",
    category: "meditation",
    badge: "Handwoven",
    origin: "Panipat & Varanasi Loom",
    image: "assets/images/puja-aasan.jpg",
    shortDesc:
      "Serene handwoven prayer and meditation mats featuring traditional Indian borders in organic cotton, wool, and raw-silk blends.",
    beadInfo: "24×24 in / Custom Sizes",
    moq: "50 Pieces",
    specs: {
      Material: "100% Organic Cotton / Pure Kusha Grass / Velvet-Silk",
      Dimensions: "24×24 in, 24×36 in, or Custom Studio Sizes",
      Colors: "Ivory, Sacred Saffron, Maroon, Antique Gold",
      "Backing": "Stitched Cotton or Anti-Slip Natural Backing",
      Packaging: "Rolled Cotton Strap & Master Export Cartons",
      "Minimum Order": "50 Pieces",
    },
  },
  {
    id: "meditation-accessories",
    name: "Meditation Accessories",
    category: "meditation",
    badge: "Curated Export Line",
    origin: "Moradabad & Rishikesh",
    image: "assets/images/meditation-accessories.jpg",
    shortDesc:
      "Complete mindfulness assortment including hand-hammered brass singing bowls, organic cotton zafu cushions, brass diyas, and incense holders.",
    beadInfo: "Bowls, Cushions & Brassware",
    moq: "25 Sets",
    specs: {
      "Product Range": "Singing Bowls, Zafu Cushions, Incense Burners, Diyas",
      Materials: "Hand-Hammered Brass, Rosewood, Organic Buckwheat Cotton",
      "Acoustic Check": "Tone-tested singing bowls with wooden strikers",
      "Customization": "Laser-engraved or embossed brand logos",
      Packaging: "Shock-safe foam-free corrugated export boxes",
      "Minimum Order": "25 Assorted Sets / 50 Individual Units",
    },
  },
  {
    id: "sphatik-mala",
    name: "Sphatik Mala",
    category: "malas",
    badge: "AAA Natural Quartz",
    origin: "Jaipur Lapidary",
    image: "assets/images/sphatik-mala.jpg",
    shortDesc:
      "Crystal-clear natural quartz (Sphatik) malas precision-faceted and smoothly rounded for cooling meditative clarity and high-end gifting.",
    beadInfo: "AAA Clear Quartz (8mm)",
    moq: "30 Pieces",
    specs: {
      Material: "100% Natural Clear Crystal Quartz (Sphatik)",
      "Cut Options": "Smooth Round & Diamond-Cut Faceted Beads",
      "Bead Count": "108 Beads + 1 Crystal Guru Bead",
      "Bead Sizes": "6mm, 8mm, 10mm",
      Packaging: "Velvet Jewellery Box & Authenticity Card",
      "Minimum Order": "30 Pieces",
    },
  },
];

// State
let activeFilter = "all";
let quoteList = [];

// DOM Elements
const productsGrid = document.getElementById("productsGrid");
const filterButtons = document.querySelectorAll(".filter-btn");
const quoteCountBadge = document.getElementById("quoteCountBadge");
const openQuoteDrawerBtn = document.getElementById("openQuoteDrawer");
const closeQuoteDrawerBtn = document.getElementById("closeQuoteDrawer");
const quoteDrawerBackdrop = document.getElementById("quoteDrawerBackdrop");
const quoteDrawerItems = document.getElementById("quoteDrawerItems");
const quoteDrawerFooter = document.getElementById("quoteDrawerFooter");
const proceedToInquiryBtn = document.getElementById("proceedToInquiryBtn");
const sendDrawerEmailBtn = document.getElementById("sendDrawerEmailBtn");

const productModalBackdrop = document.getElementById("productModalBackdrop");
const closeProductModalBtn = document.getElementById("closeProductModal");
const modalContent = document.getElementById("modalContent");

const inquiryForm = document.getElementById("inquiryForm");
const copyInquiryBtn = document.getElementById("copyInquiryBtn");
const copyEmailBtn = document.getElementById("copyEmailBtn");
const formFeedback = document.getElementById("formFeedback");
const toastEl = document.getElementById("toastNotification");

const mobileMenuBtn = document.getElementById("mobileMenuBtn");
const mainNav = document.getElementById("mainNav");

// Utilities
function showToast(message) {
  if (!toastEl) return;
  toastEl.textContent = message;
  toastEl.classList.add("visible");
  clearTimeout(showToast._timer);
  showToast._timer = setTimeout(() => {
    toastEl.classList.remove("visible");
  }, 2800);
}

function isInQuote(productId) {
  return quoteList.some((item) => item.id === productId);
}

function syncFormCheckboxesWithQuote() {
  const checkboxes = document.querySelectorAll(
    '#formProductCheckboxes input[type="checkbox"]'
  );
  const selectedNames = new Set(quoteList.map((item) => item.name));
  checkboxes.forEach((cb) => {
    if (selectedNames.has(cb.value)) {
      cb.checked = true;
    }
  });
}

// Render Product Grid
function renderProducts() {
  if (!productsGrid) return;

  const filtered =
    activeFilter === "all"
      ? PRODUCTS
      : PRODUCTS.filter((product) => product.category === activeFilter);

  productsGrid.innerHTML = filtered
    .map((product) => {
      const added = isInQuote(product.id);
      return `
        <article class="product-card" data-product-id="${product.id}">
          <div class="product-media">
            <img src="${product.image}" alt="${product.name} — Ganga Overseas export product" loading="lazy" />
            <span class="product-badge">${product.badge}</span>
          </div>
          <div class="product-body">
            <span class="product-origin">${product.origin}</span>
            <h3 class="product-title">${product.name}</h3>
            <p class="product-desc">${product.shortDesc}</p>
            <div class="product-specs-mini">
              <div class="spec-mini-item">
                <span>Specification</span>
                <strong>${product.beadInfo}</strong>
              </div>
              <div class="spec-mini-item">
                <span>Export MOQ</span>
                <strong>${product.moq}</strong>
              </div>
            </div>
            <div class="product-actions">
              <button type="button" class="btn btn-outline js-view-specs" data-id="${product.id}">
                View Specs
              </button>
              <button
                type="button"
                class="btn ${added ? "btn-added" : "btn-primary"} js-toggle-quote"
                data-id="${product.id}"
              >
                ${added ? "✓ In Quote" : "+ Add to Quote"}
              </button>
            </div>
          </div>
        </article>
      `;
    })
    .join("");
}

// Toggle item in Quote List
function toggleQuoteItem(productId) {
  const product = PRODUCTS.find((p) => p.id === productId);
  if (!product) return;

  const existingIndex = quoteList.findIndex((item) => item.id === productId);
  if (existingIndex >= 0) {
    quoteList.splice(existingIndex, 1);
    showToast(`Removed ${product.name} from Quote List`);
  } else {
    quoteList.push({
      id: product.id,
      name: product.name,
      image: product.image,
      moq: product.moq,
      quantity: "100 units",
    });
    showToast(`Added ${product.name} to Quote List`);
  }

  updateQuoteUI();
  renderProducts();
  syncFormCheckboxesWithQuote();
}

function updateQuoteUI() {
  if (quoteCountBadge) {
    quoteCountBadge.textContent = String(quoteList.length);
  }
  renderQuoteDrawer();
}

function renderQuoteDrawer() {
  if (!quoteDrawerItems || !quoteDrawerFooter) return;

  if (quoteList.length === 0) {
    quoteDrawerItems.innerHTML = `
      <div class="drawer-empty">
        <p><strong>Your export quote list is empty.</strong></p>
        <p>Select any product from our sacred catalog to build a wholesale quotation request.</p>
      </div>
    `;
    quoteDrawerFooter.style.display = "none";
    return;
  }

  quoteDrawerFooter.style.display = "grid";
  quoteDrawerItems.innerHTML = quoteList
    .map(
      (item) => `
      <div class="drawer-item">
        <img src="${item.image}" alt="${item.name}" />
        <div>
          <div class="drawer-item-top">
            <h4>${item.name}</h4>
            <button type="button" class="remove-item-btn js-remove-quote" data-id="${item.id}">
              Remove
            </button>
          </div>
          <div class="drawer-item-controls">
            <label for="qty-${item.id}">MOQ: ${item.moq}</label>
            <select id="qty-${item.id}" class="js-qty-select" data-id="${item.id}">
              <option value="50 units" ${item.quantity === "50 units" ? "selected" : ""}>50 units</option>
              <option value="100 units" ${item.quantity === "100 units" ? "selected" : ""}>100 units</option>
              <option value="250 units" ${item.quantity === "250 units" ? "selected" : ""}>250 units</option>
              <option value="500+ units" ${item.quantity === "500+ units" ? "selected" : ""}>500+ units</option>
            </select>
          </div>
        </div>
      </div>
    `
    )
    .join("");
}

// Product Specification Modal
function openProductModal(productId) {
  const product = PRODUCTS.find((p) => p.id === productId);
  if (!product || !modalContent || !productModalBackdrop) return;

  const added = isInQuote(product.id);
  const specRows = Object.entries(product.specs)
    .map(
      ([label, val]) => `
      <div class="spec-row">
        <span>${label}</span>
        <strong>${val}</strong>
      </div>
    `
    )
    .join("");

  modalContent.innerHTML = `
    <div class="modal-image-col">
      <img src="${product.image}" alt="${product.name}" />
    </div>
    <div class="modal-info-col">
      <span class="section-kicker">${product.origin}</span>
      <h2 id="modalProductTitle">${product.name}</h2>
      <p>${product.shortDesc}</p>
      <div class="spec-table">
        ${specRows}
      </div>
      <div class="product-actions">
        <button
          type="button"
          class="btn ${added ? "btn-added" : "btn-primary"} js-modal-add-quote"
          data-id="${product.id}"
        >
          ${added ? "✓ Added to Quote List" : "+ Add to Export Quote"}
        </button>
        <a href="#contact" class="btn btn-outline js-modal-inquire" data-name="${product.name}">
          Direct Inquiry
        </a>
      </div>
    </div>
  `;

  productModalBackdrop.hidden = false;
  document.body.style.overflow = "hidden";
}

function closeProductModal() {
  if (!productModalBackdrop) return;
  productModalBackdrop.hidden = true;
  document.body.style.overflow = "";
}

function openQuoteDrawer() {
  if (!quoteDrawerBackdrop) return;
  renderQuoteDrawer();
  quoteDrawerBackdrop.hidden = false;
  document.body.style.overflow = "hidden";
}

function closeQuoteDrawer() {
  if (!quoteDrawerBackdrop) return;
  quoteDrawerBackdrop.hidden = true;
  document.body.style.overflow = "";
}

// Inquiry Formatting & Submission
function collectInquiryData() {
  const name = document.getElementById("buyerName")?.value.trim() || "";
  const email = document.getElementById("buyerEmail")?.value.trim() || "";
  const country = document.getElementById("destinationCountry")?.value.trim() || "";
  const volume = document.getElementById("orderQuantity")?.value || "";
  const notes = document.getElementById("inquiryNotes")?.value.trim() || "";

  const checkedProducts = Array.from(
    document.querySelectorAll('#formProductCheckboxes input[type="checkbox"]:checked')
  ).map((cb) => {
    const quoted = quoteList.find((q) => q.name === cb.value);
    return quoted ? `${cb.value} (${quoted.quantity})` : cb.value;
  });

  return { name, email, country, volume, notes, checkedProducts };
}

function buildMailtoHref(subject, body) {
  return `mailto:${EXPORT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

function formatInquiryEmailBody(data) {
  const productLine =
    data.checkedProducts.length > 0
      ? data.checkedProducts.join(", ")
      : "General Spiritual & Meditation Export Catalog";

  return [
    "Namaste Ganga Overseas Export Team,",
    "",
    "I would like to request an export quotation with the following details:",
    "",
    `• Name / Company: ${data.name || "Not specified"}`,
    `• Business Email: ${data.email || "Not specified"}`,
    `• Destination Country: ${data.country || "Not specified"}`,
    `• Estimated Volume: ${data.volume}`,
    `• Products of Interest: ${productLine}`,
    `• Notes & Packaging Requirements: ${data.notes || "Standard export inquiry"}`,
    "",
    "Please share wholesale pricing, MOQ details, and shipping timeline.",
  ].join("\n");
}

// Event Listeners
filterButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    activeFilter = btn.dataset.filter || "all";
    filterButtons.forEach((b) => {
      b.classList.remove("active");
      b.setAttribute("aria-selected", "false");
    });
    btn.classList.add("active");
    btn.setAttribute("aria-selected", "true");
    renderProducts();
  });
});

if (productsGrid) {
  productsGrid.addEventListener("click", (e) => {
    const viewBtn = e.target.closest(".js-view-specs");
    const quoteBtn = e.target.closest(".js-toggle-quote");

    if (viewBtn) {
      openProductModal(viewBtn.dataset.id);
    } else if (quoteBtn) {
      toggleQuoteItem(quoteBtn.dataset.id);
    }
  });
}

if (modalContent) {
  modalContent.addEventListener("click", (e) => {
    const addBtn = e.target.closest(".js-modal-add-quote");
    const inquireLink = e.target.closest(".js-modal-inquire");

    if (addBtn) {
      const id = addBtn.dataset.id;
      toggleQuoteItem(id);
      const added = isInQuote(id);
      addBtn.className = `btn ${added ? "btn-added" : "btn-primary"} js-modal-add-quote`;
      addBtn.textContent = added ? "✓ Added to Quote List" : "+ Add to Export Quote";
    } else if (inquireLink) {
      const name = inquireLink.dataset.name;
      const checkbox = Array.from(
        document.querySelectorAll('#formProductCheckboxes input[type="checkbox"]')
      ).find((cb) => cb.value === name);
      if (checkbox) checkbox.checked = true;
      closeProductModal();
    }
  });
}

if (closeProductModalBtn) {
  closeProductModalBtn.addEventListener("click", closeProductModal);
}
if (productModalBackdrop) {
  productModalBackdrop.addEventListener("click", (e) => {
    if (e.target === productModalBackdrop) closeProductModal();
  });
}

if (openQuoteDrawerBtn) {
  openQuoteDrawerBtn.addEventListener("click", openQuoteDrawer);
}
if (closeQuoteDrawerBtn) {
  closeQuoteDrawerBtn.addEventListener("click", closeQuoteDrawer);
}
if (quoteDrawerBackdrop) {
  quoteDrawerBackdrop.addEventListener("click", (e) => {
    if (e.target === quoteDrawerBackdrop) closeQuoteDrawer();
  });
}

if (quoteDrawerItems) {
  quoteDrawerItems.addEventListener("click", (e) => {
    const removeBtn = e.target.closest(".js-remove-quote");
    if (removeBtn) {
      toggleQuoteItem(removeBtn.dataset.id);
    }
  });

  quoteDrawerItems.addEventListener("change", (e) => {
    const qtySelect = e.target.closest(".js-qty-select");
    if (qtySelect) {
      const item = quoteList.find((q) => q.id === qtySelect.dataset.id);
      if (item) {
        item.quantity = qtySelect.value;
      }
    }
  });
}

if (proceedToInquiryBtn) {
  proceedToInquiryBtn.addEventListener("click", () => {
    syncFormCheckboxesWithQuote();
    closeQuoteDrawer();
    document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
    showToast("Quote items synced to inquiry form");
  });
}

if (sendDrawerEmailBtn) {
  sendDrawerEmailBtn.addEventListener("click", () => {
    const itemsSummary = quoteList.map((q) => `${q.name} (${q.quantity})`).join(", ");
    const body = [
      "Namaste Ganga Overseas Export Team,",
      "",
      "Please share an export quotation for the following selected products:",
      itemsSummary || "Catalog Inquiry",
      "",
      "Looking forward to your wholesale price list and shipping options.",
    ].join("\n");
    window.location.href = buildMailtoHref("Wholesale Export Quote Request — Ganga Overseas", body);
  });
}

if (inquiryForm) {
  inquiryForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const data = collectInquiryData();

    if (!data.name || !data.email || !data.country) {
      formFeedback.textContent = "Please fill in your name/company, email, and destination country.";
      formFeedback.classList.add("error");
      return;
    }

    formFeedback.classList.remove("error");
    const subject = `Export Quote Inquiry from ${data.name} (${data.country})`;
    const body = formatInquiryEmailBody(data);

    window.location.href = buildMailtoHref(subject, body);
    formFeedback.textContent =
      "Your email client has been opened with the prepared export inquiry for gangaoverseas7@gmail.com.";
    showToast("Export inquiry prepared!");
  });
}

if (copyInquiryBtn) {
  copyInquiryBtn.addEventListener("click", async () => {
    const data = collectInquiryData();
    const text = formatInquiryEmailBody(data);
    try {
      await navigator.clipboard.writeText(text);
      formFeedback.classList.remove("error");
      formFeedback.textContent = `Inquiry text copied! Paste and send directly to ${EXPORT_EMAIL}.`;
      showToast("Inquiry copied to clipboard");
    } catch {
      formFeedback.textContent = `Please email your inquiry directly to ${EXPORT_EMAIL}.`;
    }
  });
}

if (copyEmailBtn) {
  copyEmailBtn.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(EXPORT_EMAIL);
      copyEmailBtn.textContent = "Copied!";
      showToast("Email copied: gangaoverseas7@gmail.com");
      setTimeout(() => {
        copyEmailBtn.textContent = "Copy";
      }, 2000);
    } catch {
      showToast(EXPORT_EMAIL);
    }
  });
}

if (mobileMenuBtn && mainNav) {
  mobileMenuBtn.addEventListener("click", () => {
    const isOpen = mainNav.classList.toggle("open");
    mobileMenuBtn.setAttribute("aria-expanded", String(isOpen));
  });

  mainNav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      mainNav.classList.remove("open");
      mobileMenuBtn.setAttribute("aria-expanded", "false");
    });
  });
}

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") {
    closeProductModal();
    closeQuoteDrawer();
  }
});

// Initialize
const yearEl = document.getElementById("currentYear");
if (yearEl) {
  yearEl.textContent = String(new Date().getFullYear());
}
renderProducts();
updateQuoteUI();
