// ── Base API helper ──────────────────────────────────────────────────────
const BASE = "http://127.0.0.1:5000/api";

async function api(path, method = "GET", body = null) {
  try {
    const opts = { method, headers: { "Content-Type": "application/json" } };
    if (body) opts.body = JSON.stringify(body);
    const res = await fetch(BASE + path, opts);
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    return await res.json();
  } catch (err) {
    showToast(err.message || "API error", "error");
    throw err;
  }
}

// ── Dashboard ────────────────────────────────────────────────────────────
const API = {
  // Dashboard
  getStats:       () => api("/dashboard/stats"),
  getRecentOrders:() => api("/dashboard/recent-orders"),
  getSalesTrend:  () => api("/dashboard/sales-trend"),

  // Customers
  getCustomers:   () => api("/customers/"),
  getCustomer:    (id) => api(`/customers/${id}`),
  addCustomer:    (d) => api("/customers/", "POST", d),
  updateCustomer: (id, d) => api(`/customers/${id}`, "PUT", d),
  deleteCustomer: (id) => api(`/customers/${id}`, "DELETE"),

  // Inventory
  getInventory:   (type) => api(`/inventory/${type ? "?type=" + type : ""}`),
  getLowStock:    () => api("/inventory/low-stock"),
  addItem:        (d) => api("/inventory/", "POST", d),
  updateItem:     (id, d) => api(`/inventory/${id}`, "PUT", d),
  deleteItem:     (id) => api(`/inventory/${id}`, "DELETE"),

  // Orders
  getOrders:      (status) => api(`/orders/${status ? "?status=" + status : ""}`),
  createOrder:    (d) => api("/orders/", "POST", d),
  updateOrderStatus: (id, status) => api(`/orders/${id}/status`, "PATCH", { status }),
  deleteOrder:    (id) => api(`/orders/${id}`, "DELETE"),

  // Invoices
  getInvoices:    () => api("/invoices/"),
  createInvoice:  (d) => api("/invoices/", "POST", d),
  markPaid:       (id, method) => api(`/invoices/${id}/pay`, "PATCH", { payment_method: method }),

  // Sales
  getSales:       () => api("/sales/"),
  getSalesSummary:() => api("/sales/summary"),
  createSale:     (d) => api("/sales/", "POST", d),

  // AI Recommendations
  recommend:      (customerId) => api(`/recommendations/${customerId}`),
  recommendManual:(d) => api("/recommendations/manual", "POST", d),
};