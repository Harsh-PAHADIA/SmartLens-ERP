// ── Customers page ────────────────────────────────────────────────────────
async function renderCustomers() {
  const customers = await API.getCustomers().catch(() => []);

  document.getElementById("page-content").innerHTML = `
    <div class="page-header" style="display:flex;align-items:center;gap:16px">
      <div>
        <h2>${t("customersTitle")}</h2>
        <p>${t("customersSub")}</p>
      </div>
      <button class="btn btn-primary" style="margin-left:auto" id="btn-add-customer">${t("addCustomer")}</button>
    </div>
    <div class="card">
      <div class="card-body" style="padding:0">
        <div class="table-wrap">
          <table>
            <thead>
              <tr>
                <th>${t("thId")}</th><th>${t("thCustomer")}</th><th>${t("thPhone")}</th>
                <th>${t("thUsage")}</th><th>${t("thBudget")}</th>
                <th>${t("thPrescription")}</th><th>${t("thActions")}</th>
              </tr>
            </thead>
            <tbody>
              ${customers.length ? customers.map(c => `
                <tr data-id="${c.id}">
                  <td><strong>#${c.id}</strong></td>
                  <td>
                    <div style="font-weight:600">${c.name}</div>
                    <div style="font-size:0.75rem;color:var(--text-muted)">${c.email}</div>
                  </td>
                  <td>${c.phone || "—"}</td>
                  <td><span class="badge badge-lens">${c.usage_pattern}</span></td>
                  <td>${fmtCurrency(c.budget)}</td>
                  <td style="font-size:0.78rem">
                    Sph: ${c.prescription?.right_eye?.sphere ?? 0} /
                    Cyl: ${c.prescription?.right_eye?.cylinder ?? 0} /
                    Ax: ${c.prescription?.right_eye?.axis ?? 0}
                  </td>
                  <td>
                    <div style="display:flex;gap:6px">
                      <button class="btn btn-sm btn-ghost btn-view-rx" data-id="${c.id}">${t("viewRx")}</button>
                      <button class="btn btn-sm btn-ghost btn-edit-cust" data-id="${c.id}">${t("btnEdit")}</button>
                      <button class="btn btn-sm btn-danger btn-del-cust" data-id="${c.id}">${t("btnDelete")}</button>
                    </div>
                  </td>
                </tr>`).join("") : `<tr><td colspan="7"><div class="empty-state"><p>${t("noCustomers")}</p></div></td></tr>`}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  `;

  document.getElementById("btn-add-customer").onclick = () => showCustomerForm();

  document.querySelectorAll(".btn-del-cust").forEach(b => {
    b.onclick = async () => {
      if (!confirm(t("deleteCustomerConfirm"))) return;
      await API.deleteCustomer(b.dataset.id);
      showToast(t("customerDeleted")); renderCustomers();
    };
  });
  document.querySelectorAll(".btn-edit-cust").forEach(b => {
    b.onclick = async () => {
      const c = await API.getCustomer(b.dataset.id);
      showCustomerForm(c);
    };
  });
  document.querySelectorAll(".btn-view-rx").forEach(b => {
    b.onclick = async () => {
      const c = await API.getCustomer(b.dataset.id);
      const rx = c.prescription;
      openModal(`${t("prescriptionTitle")} — ${c.name}`, `
        <div class="rx-block">
          <table class="rx-table">
            <thead><tr><th></th><th>${t("sphere")}</th><th>${t("cylinder")}</th><th>${t("axis")}</th></tr></thead>
            <tbody>
              <tr><td><strong>${t("rightEye")}</strong></td>
                  <td>${rx.right_eye.sphere}</td><td>${rx.right_eye.cylinder}</td><td>${rx.right_eye.axis}&deg;</td></tr>
              <tr><td><strong>${t("leftEye")}</strong></td>
                  <td>${rx.left_eye.sphere}</td><td>${rx.left_eye.cylinder}</td><td>${rx.left_eye.axis}&deg;</td></tr>
            </tbody>
          </table>
          <p style="margin-top:10px;font-size:0.8rem;color:var(--text-secondary)">
            ${t("pdLabel")}: ${rx.pd} mm &nbsp;|&nbsp; ${t("usageLabel")}: ${c.usage_pattern} &nbsp;|&nbsp; ${t("thBudget")}: ${fmtCurrency(c.budget)}
          </p>
        </div>
        <div class="form-actions">
          <button class="btn btn-primary" onclick="navigate('recommendations');closeModal()">${t("getRec")}</button>
          <button class="btn btn-ghost" onclick="closeModal()">${t("close")}</button>
        </div>
      `);
    };
  });
}

function customerFormHtml(c = {}) {
  const rx = c.prescription || {};
  const r = rx.right_eye || {}; const l = rx.left_eye || {};
  return `
    <div class="form-grid">
      <div class="form-group"><label>${t("fullName")} *</label><input id="cf-name" value="${c.name||''}" placeholder="e.g. Aisha Raza"></div>
      <div class="form-group"><label>${t("email")} *</label><input id="cf-email" type="email" value="${c.email||''}"></div>
      <div class="form-group"><label>${t("phone")}</label><input id="cf-phone" value="${c.phone||''}"></div>
      <div class="form-group"><label>${t("dob")}</label><input id="cf-dob" type="date" value="${c.dob||''}"></div>
      <div class="form-group" style="grid-column:1/-1"><label>${t("address")}</label><input id="cf-address" value="${c.address||''}"></div>
    </div>
    <div class="form-section-title">${t("prescriptionTitle")}</div>
    <div class="form-grid-3">
      <div class="form-group"><label>${t("rightEye")} ${t("sphere")}</label><input id="cf-rs" type="number" step="0.25" value="${r.sphere||0}"></div>
      <div class="form-group"><label>${t("rightEye")} ${t("cylinder")}</label><input id="cf-rc" type="number" step="0.25" value="${r.cylinder||0}"></div>
      <div class="form-group"><label>${t("rightEye")} ${t("axis")}</label><input id="cf-ra" type="number" value="${r.axis||0}"></div>
      <div class="form-group"><label>${t("leftEye")} ${t("sphere")}</label><input id="cf-ls" type="number" step="0.25" value="${l.sphere||0}"></div>
      <div class="form-group"><label>${t("leftEye")} ${t("cylinder")}</label><input id="cf-lc" type="number" step="0.25" value="${l.cylinder||0}"></div>
      <div class="form-group"><label>${t("leftEye")} ${t("axis")}</label><input id="cf-la" type="number" value="${l.axis||0}"></div>
      <div class="form-group"><label>${t("pdLabel")} (mm)</label><input id="cf-pd" type="number" step="0.5" value="${rx.pd||63}"></div>
      <div class="form-group"><label>${t("usagePattern")}</label>
        <select id="cf-usage">
          ${["general","computer","driving","reading"].map(u => `<option value="${u}" ${c.usage_pattern===u?"selected":""}>${u}</option>`).join("")}
        </select>
      </div>
      <div class="form-group"><label>${t("budget")}</label><input id="cf-budget" type="number" step="100" value="${c.budget||0}"></div>
    </div>
    <div class="form-actions">
      <button class="btn btn-ghost" onclick="closeModal()">${t("cancel")}</button>
      <button class="btn btn-primary" id="cf-submit">${c.id ? t("update") : t("add")} ${t("navCustomers").replace("+","").trim()}</button>
    </div>
  `;
}

function showCustomerForm(c = {}) {
  openModal(c.id ? t("editCustomer") : t("newCustomer"), customerFormHtml(c));
  document.getElementById("cf-submit").onclick = async () => {
    const payload = {
      name: document.getElementById("cf-name").value,
      email: document.getElementById("cf-email").value,
      phone: document.getElementById("cf-phone").value,
      dob: document.getElementById("cf-dob").value,
      address: document.getElementById("cf-address").value,
      usage_pattern: document.getElementById("cf-usage").value,
      budget: parseFloat(document.getElementById("cf-budget").value) || 0,
      prescription: {
        right_eye: { sphere: +document.getElementById("cf-rs").value, cylinder: +document.getElementById("cf-rc").value, axis: +document.getElementById("cf-ra").value },
        left_eye:  { sphere: +document.getElementById("cf-ls").value, cylinder: +document.getElementById("cf-lc").value, axis: +document.getElementById("cf-la").value },
        pd: +document.getElementById("cf-pd").value,
      }
    };
    if (c.id) await API.updateCustomer(c.id, payload);
    else await API.addCustomer(payload);
    showToast(c.id ? t("customerUpdated") : t("customerAdded"));
    closeModal(); renderCustomers();
  };
}
