// ── Toast notifications ───────────────────────────────────────────────────
function showToast(msg, type = "success") {
  const tc = document.getElementById("toast-container");
  if (!tc) return;
  const icon = type === "success" ? "+" : "!";
  const el = document.createElement("div");
  el.className = `toast ${type}`;
  el.innerHTML = `<span class="toast-icon">${icon}</span> ${msg}`;
  tc.appendChild(el);
  setTimeout(() => el.remove(), 3500);
}

// ── SPA Router ────────────────────────────────────────────────────────────
const ROUTES = {
  dashboard:       renderDashboard,
  customers:       renderCustomers,
  inventory:       renderInventory,
  orders:          renderOrders,
  invoices:        renderInvoices,
  recommendations: renderRecommendations,
};

let currentPage = "dashboard";

const PAGE_META = {
  dashboard:       { title: "navDashboard",  sub: "subDashboard" },
  customers:       { title: "navCustomers",  sub: "subCustomers" },
  inventory:       { title: "navInventory",  sub: "subInventory" },
  orders:          { title: "navOrders",     sub: "subOrders" },
  invoices:        { title: "navInvoices",   sub: "subInvoices" },
  recommendations: { title: "navAI",         sub: "subAI" },
};

async function navigate(page) {
  currentPage = page;

  document.querySelectorAll(".nav-item").forEach(n => {
    n.classList.toggle("active", n.dataset.page === page);
  });

  const meta = PAGE_META[page] || {};
  const titleEl = document.getElementById("topbar-title");
  const subEl   = document.getElementById("topbar-subtitle");
  if (titleEl) titleEl.textContent = t(meta.title || page);
  if (subEl)   subEl.textContent   = t(meta.sub   || "");

  const content = document.getElementById("page-content");
  content.innerHTML = `<div class="loading"><div class="spinner"></div> ${t("loading")}</div>`;
  await ROUTES[page]();
}

// ── Modal helpers ─────────────────────────────────────────────────────────
function openModal(title, bodyHtml) {
  document.getElementById("modal-title").textContent = title;
  document.getElementById("modal-body").innerHTML = bodyHtml;
  document.getElementById("modal-overlay").classList.add("open");
}
function closeModal() {
  document.getElementById("modal-overlay").classList.remove("open");
}

// ── Format helpers ────────────────────────────────────────────────────────
function fmtDate(iso) {
  if (!iso) return "—";
  return new Date(iso).toLocaleDateString(currentLang === "jp" ? "ja-JP" : "en-IN", {
    day: "numeric", month: "short", year: "numeric"
  });
}
function fmtCurrency(n) {
  return "Rs. " + Number(n || 0).toLocaleString("en-IN", { maximumFractionDigits: 2 });
}
function statusBadge(s) {
  const label = t("status_" + s) || s.replace("_", " ");
  return `<span class="badge badge-${s}">${label}</span>`;
}

// ── Init ──────────────────────────────────────────────────────────────────
async function init() {
  // Low stock badge
  try {
    const ls = await API.getLowStock();
    if (ls.count > 0) {
      const badge = document.getElementById("low-stock-badge");
      if (badge) { badge.textContent = ls.count; badge.style.display = "inline"; }
    }
  } catch(e) {}

  // Apply initial i18n to static elements
  updateStaticText();

  // Nav click events
  document.querySelectorAll(".nav-item").forEach(n => {
    n.addEventListener("click", () => navigate(n.dataset.page));
  });

  // Close modal
  document.getElementById("modal-close").addEventListener("click", closeModal);
  document.getElementById("modal-overlay").addEventListener("click", e => {
    if (e.target === e.currentTarget) closeModal();
  });

  navigate("dashboard");
}

document.addEventListener("DOMContentLoaded", init);
