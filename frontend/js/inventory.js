// ── Inventory page ────────────────────────────────────────────────────────
async function renderInventory() {
  const [items, lowStockData] = await Promise.all([API.getInventory(), API.getLowStock()]).catch(() => [[], { low_stock_items: [], count: 0 }]);
  const lowIds = new Set((lowStockData.low_stock_items || []).map(i => i.id));

  document.getElementById("page-content").innerHTML = `
    <div class="page-header" style="display:flex;align-items:center;gap:16px">
      <div>
        <h2>${t("inventoryTitle")}</h2>
        <p>${items.length} ${t("thProduct")} &nbsp;|&nbsp; <span style="color:var(--danger)">${lowStockData.count || 0} ${t("lowStock")}</span></p>
      </div>
      <div style="margin-left:auto;display:flex;gap:10px">
        <select id="inv-filter" class="btn btn-ghost" style="padding:8px 14px">
          <option value="">${t("allTypes")}</option>
          <option value="lens">${t("lenses")}</option>
          <option value="frame">${t("frames")}</option>
          <option value="accessory">${t("accessories")}</option>
        </select>
        <button class="btn btn-primary" id="btn-add-item">${t("addItem")}</button>
      </div>
    </div>

    ${lowStockData.count > 0 ? `
    <div class="alert-bar">
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/><line x1="12" y1="9" x2="12" y2="13"/></svg>
      ${lowStockData.count} ${t("lowStockItems")}
      <strong style="margin-left:6px">${(lowStockData.low_stock_items||[]).map(i=>i.product_name).join(", ")}</strong>
    </div>` : ""}

    <div class="card">
      <div class="card-body" style="padding:0">
        <div class="table-wrap">
          <table>
            <thead><tr>
              <th>${t("thSKU")}</th><th>${t("thProduct")}</th><th>${t("thType")}</th>
              <th>${t("thBrand")}</th><th>${t("thQty")}</th><th>${t("thPrice")}</th>
              <th>${t("thStock")}</th><th>${t("thActions")}</th>
            </tr></thead>
            <tbody id="inv-body">
              ${renderInvRows(items, lowIds)}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  `;

  document.getElementById("btn-add-item").onclick = () => showItemForm();
  document.getElementById("inv-filter").onchange = async (e) => {
    const filtered = await API.getInventory(e.target.value).catch(() => []);
    document.getElementById("inv-body").innerHTML = renderInvRows(filtered, lowIds);
    bindInvButtons();
  };
  bindInvButtons();
}

function renderInvRows(items, lowIds) {
  if (!items.length) return `<tr><td colspan="8"><div class="empty-state"><p>${t("noInventory")}</p></div></td></tr>`;
  return items.map(i => `
    <tr>
      <td><code style="font-size:0.75rem;color:var(--text-muted)">${i.sku||"—"}</code></td>
      <td>
        <div style="font-weight:600">${i.product_name}</div>
        <div style="font-size:0.72rem;color:var(--text-muted)">${i.lens_type||i.frame_material||""}</div>
      </td>
      <td><span class="badge badge-${i.product_type}">${i.product_type}</span></td>
      <td>${i.brand||"—"}</td>
      <td>
        <span style="font-weight:700;color:${lowIds.has(i.id)?'var(--danger)':'var(--text-primary)'}">${i.quantity}</span>
        <span style="font-size:0.7rem;color:var(--text-muted)"> / ${i.reorder_level}</span>
      </td>
      <td>${fmtCurrency(i.price)}</td>
      <td><span class="badge ${lowIds.has(i.id)?"badge-low":"badge-ok"}">${lowIds.has(i.id)?t("lowStock"):t("inStock")}</span></td>
      <td>
        <div style="display:flex;gap:6px">
          <button class="btn btn-sm btn-ghost inv-edit" data-id="${i.id}">${t("btnEdit")}</button>
          <button class="btn btn-sm btn-danger inv-del" data-id="${i.id}">${t("btnDelete")}</button>
        </div>
      </td>
    </tr>`).join("");
}

function bindInvButtons() {
  document.querySelectorAll(".inv-del").forEach(b => {
    b.onclick = async () => {
      if (!confirm(t("deleteItemConfirm"))) return;
      await API.deleteItem(b.dataset.id);
      showToast(t("itemRemoved")); renderInventory();
    };
  });
  document.querySelectorAll(".inv-edit").forEach(b => {
    b.onclick = () => showItemForm({ id: b.dataset.id });
  });
}

function itemFormHtml(item = {}) {
  return `
    <div class="form-grid">
      <div class="form-group"><label>${t("productName")} *</label><input id="if-name" value="${item.product_name||''}"></div>
      <div class="form-group"><label>${t("thType")}</label>
        <select id="if-type">
          ${["lens","frame","accessory"].map(tp=>`<option value="${tp}" ${item.product_type===tp?"selected":""}>${tp}</option>`).join("")}
        </select>
      </div>
      <div class="form-group"><label>${t("thBrand")}</label><input id="if-brand" value="${item.brand||''}"></div>
      <div class="form-group"><label>${t("thSKU")}</label><input id="if-sku" value="${item.sku||''}"></div>
      <div class="form-group"><label>${t("thQty")}</label><input id="if-qty" type="number" value="${item.quantity||0}"></div>
      <div class="form-group"><label>${t("thPrice")} (Rs.)</label><input id="if-price" type="number" step="0.01" value="${item.price||0}"></div>
      <div class="form-group"><label>${t("reorderLevel")}</label><input id="if-reorder" type="number" value="${item.reorder_level||5}"></div>
      <div class="form-group"><label>${t("lensType")}</label>
        <select id="if-lens">
          ${["","single-vision","bifocal","progressive","high-index","blue-cut","photochromic"].map(tp=>`<option value="${tp}" ${item.lens_type===tp?"selected":""}>${tp||"N/A"}</option>`).join("")}
        </select>
      </div>
      <div class="form-group"><label>${t("frameMaterial")}</label>
        <select id="if-frame">
          ${["","acetate","metal","titanium","rimless","tr90"].map(tp=>`<option value="${tp}" ${item.frame_material===tp?"selected":""}>${tp||"N/A"}</option>`).join("")}
        </select>
      </div>
      <div class="form-group" style="grid-column:1/-1"><label>${t("description")}</label><textarea id="if-desc">${item.description||''}</textarea></div>
    </div>
    <div class="form-actions">
      <button class="btn btn-ghost" onclick="closeModal()">${t("cancel")}</button>
      <button class="btn btn-primary" id="if-submit">${item.id ? t("update") : t("add")}</button>
    </div>
  `;
}

function showItemForm(item = {}) {
  openModal(item.id ? t("editItem") : t("newItem"), itemFormHtml(item));
  document.getElementById("if-submit").onclick = async () => {
    const payload = {
      product_name: document.getElementById("if-name").value,
      product_type: document.getElementById("if-type").value,
      brand: document.getElementById("if-brand").value,
      sku: document.getElementById("if-sku").value,
      quantity: +document.getElementById("if-qty").value,
      price: +document.getElementById("if-price").value,
      reorder_level: +document.getElementById("if-reorder").value,
      lens_type: document.getElementById("if-lens").value,
      frame_material: document.getElementById("if-frame").value,
      description: document.getElementById("if-desc").value,
    };
    if (item.id) await API.updateItem(item.id, payload);
    else await API.addItem(payload);
    showToast(item.id ? t("itemUpdated") : t("itemAdded"));
    closeModal(); renderInventory();
  };
}
