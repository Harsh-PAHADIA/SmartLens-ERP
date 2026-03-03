// ── Orders page (Kanban pipeline) ─────────────────────────────────────────
const ORDER_STAGES = ["pending","polishing","fitting","quality_check","completed","cancelled"];

async function renderOrders() {
  const orders    = await API.getOrders().catch(() => []);
  const customers = await API.getCustomers().catch(() => []);
  const inventory = await API.getInventory().catch(() => []);

  const buckets = {};
  ORDER_STAGES.forEach(s => buckets[s] = []);
  orders.forEach(o => { if (buckets[o.status]) buckets[o.status].push(o); });

  document.getElementById("page-content").innerHTML = `
    <div class="page-header" style="display:flex;align-items:center;gap:16px">
      <div>
        <h2>${t("ordersTitle")}</h2>
        <p>${orders.length} ${t("totalOrders")}</p>
      </div>
      <button class="btn btn-primary" style="margin-left:auto" id="btn-add-order">${t("newOrder")}</button>
    </div>

    <div class="pipeline">
      ${ORDER_STAGES.map(stage => `
        <div class="pipeline-col">
          <div class="pipeline-col-title">
            ${t("status_" + stage)}
            <span style="float:right;opacity:.6">${buckets[stage].length}</span>
          </div>
          ${buckets[stage].length ? buckets[stage].map(o => `
            <div class="pipeline-card" data-id="${o.id}">
              <div class="p-cust">#${o.id} &middot; ${o.customer_name||"—"}</div>
              <div class="p-amount">${fmtCurrency(o.total_amount)}</div>
              <div class="p-date">${fmtDate(o.created_at)}</div>
              <div style="display:flex;gap:4px;margin-top:8px;flex-wrap:wrap">
                ${ORDER_STAGES.filter(s=>s!==stage&&s!=="cancelled").slice(0,2).map(ns => `
                  <button class="btn btn-sm btn-ghost order-status-btn" data-id="${o.id}" data-status="${ns}" style="font-size:0.65rem;padding:3px 8px">&rarr; ${t("status_"+ns)}</button>
                `).join("")}
                <button class="btn btn-sm btn-danger order-del-btn" data-id="${o.id}" style="font-size:0.65rem;padding:3px 8px">${t("btnDelete")}</button>
              </div>
            </div>`).join("") : `<div style="font-size:0.75rem;color:var(--text-muted);padding:8px;text-align:center">${t("empty")}</div>`}
        </div>`).join("")}
    </div>
  `;

  document.getElementById("btn-add-order").onclick = () => showOrderForm(customers, inventory);

  document.querySelectorAll(".order-status-btn").forEach(b => {
    b.onclick = async () => {
      await API.updateOrderStatus(b.dataset.id, b.dataset.status);
      showToast(`${t("orderMoved")} ${t("status_"+b.dataset.status)}`); renderOrders();
    };
  });
  document.querySelectorAll(".order-del-btn").forEach(b => {
    b.onclick = async () => {
      if (!confirm(t("deleteOrderConfirm"))) return;
      await API.deleteOrder(b.dataset.id);
      showToast(t("orderDeleted")); renderOrders();
    };
  });
}

function showOrderForm(customers, inventory) {
  const frames = inventory.filter(i => i.product_type === "frame");
  const lenses = inventory.filter(i => i.product_type === "lens");
  openModal(t("createOrder"), `
    <div class="form-grid">
      <div class="form-group"><label>${t("thCustomer")} *</label>
        <select id="of-cust">
          <option value="">${t("selectCustomer")}</option>
          ${customers.map(c=>`<option value="${c.id}">${c.name}</option>`).join("")}
        </select>
      </div>
      <div class="form-group"><label>${t("frame")}</label>
        <select id="of-frame">
          <option value="">${t("noFrame")}</option>
          ${frames.map(f=>`<option value="${f.id}">${f.product_name} — ${fmtCurrency(f.price)}</option>`).join("")}
        </select>
      </div>
      <div class="form-group"><label>${t("lens")}</label>
        <select id="of-lens">
          <option value="">${t("noLens")}</option>
          ${lenses.map(l=>`<option value="${l.id}">${l.product_name} — ${fmtCurrency(l.price)}</option>`).join("")}
        </select>
      </div>
      <div class="form-group" style="grid-column:1/-1"><label>${t("notes")}</label>
        <textarea id="of-notes" placeholder="${t("specialInstructions")}"></textarea>
      </div>
    </div>
    <div class="form-actions">
      <button class="btn btn-ghost" onclick="closeModal()">${t("cancel")}</button>
      <button class="btn btn-primary" id="of-submit">${t("createOrder")}</button>
    </div>
  `);
  document.getElementById("of-submit").onclick = async () => {
    const payload = {
      customer_id: +document.getElementById("of-cust").value,
      frame_id: +document.getElementById("of-frame").value || null,
      lens_id:  +document.getElementById("of-lens").value  || null,
      frame_quantity: 1, lens_quantity: 1,
      notes: document.getElementById("of-notes").value,
    };
    if (!payload.customer_id) return showToast(t("selectCustomerError"), "error");
    await API.createOrder(payload);
    showToast(t("orderCreated")); closeModal(); renderOrders();
  };
}
