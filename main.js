const contactToggle = document.getElementById("contactToggle");
const contactInfo = document.getElementById("contactInfo");

if (contactToggle && contactInfo) {
  // Keep screen readers in sync with the visual state.
  contactInfo.setAttribute("aria-hidden", "true");

  contactToggle.addEventListener("click", () => {
    const nowHidden = contactInfo.classList.toggle("hidden");
    contactToggle.setAttribute("aria-expanded", String(!nowHidden));
    contactInfo.setAttribute("aria-hidden", String(nowHidden));
  });
}

/* Expand/collapse highlight cards (Home) */
const cards = document.querySelectorAll(".info-card");

cards.forEach((card) => {
  const details = card.querySelector(".card-details");
  if (!details) return;

  function toggle() {
    const isOpen = card.classList.toggle("is-open");
    details.hidden = !isOpen;
    card.setAttribute("aria-expanded", String(isOpen));
  }

  card.addEventListener("click", toggle);
  card.addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      toggle();
    }
  });
});

/* Icebreaker generator (Home) */
const iceBtn = document.getElementById("iceBtn");
const iceText = document.getElementById("iceText");

const icebreakers = [
  "What’s something you’re looking forward to this month?",
  "What’s a small win you’ve had recently?",
  "What’s one thing you’ve learned this semester?",
  "What’s a place in NYC you’d recommend?",
  "What’s a hobby you’ve been enjoying lately?",
  "What’s a goal you’re working on right now?"
];

if (iceBtn && iceText) {
  iceBtn.addEventListener("click", () => {
    const i = Math.floor(Math.random() * icebreakers.length);
    iceText.textContent = icebreakers[i];
  });
}

/* Brand search + filter (Work) */
const brandSearch = document.getElementById("brandSearch");
const brandGrid = document.getElementById("brandGrid");
const brandCount = document.getElementById("brandCount");
const chips = document.querySelectorAll(".chip");

let activeFilter = "all";

function applyBrandFilter() {
  if (!brandGrid) return;

  const query = (brandSearch?.value || "").trim().toLowerCase();
  const brands = brandGrid.querySelectorAll(".brand-pill");

  let visible = 0;

  brands.forEach((item) => {
    const name = item.textContent.toLowerCase();
    const type = item.dataset.type;
    const origin = item.dataset.origin;

    const matchesText = name.includes(query);
    const matchesFilter =
      activeFilter === "all" || activeFilter === type || activeFilter === origin;

    const show = matchesText && matchesFilter;
    item.style.display = show ? "inline-flex" : "none";
    if (show) visible += 1;
  });

  if (brandCount) brandCount.textContent = `${visible} brands shown`;
}

if (brandSearch) {
  brandSearch.addEventListener("input", applyBrandFilter);
}

chips.forEach((chip) => {
  chip.addEventListener("click", () => {
    chips.forEach((c) => {
      c.classList.remove("selected");
      c.setAttribute("aria-pressed", "false");
    });
    chip.classList.add("selected");
    chip.setAttribute("aria-pressed", "true");
    activeFilter = chip.dataset.filter || "all";
    applyBrandFilter();
  });
});

/* Run once on load so the count isn’t blank */
if (brandGrid) applyBrandFilter();

/* Accordion (About) */
const accBtns = document.querySelectorAll(".acc-btn");

accBtns.forEach((btn) => {
  btn.addEventListener("click", () => {
    const panel = btn.nextElementSibling;
    if (!panel) return;

    const isOpen = btn.getAttribute("aria-expanded") === "true";
    btn.setAttribute("aria-expanded", String(!isOpen));
    panel.hidden = isOpen;
  });
});

/* Contact form (About) */
const form = document.getElementById("contactForm");
const formMessage = document.getElementById("formMessage");

if (form && formMessage) {
  form.addEventListener("submit", () => {
    formMessage.textContent = "Sending…";
  });
}
