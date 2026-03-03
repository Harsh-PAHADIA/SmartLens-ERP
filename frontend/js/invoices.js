// ── Invoices page ─────────────────────────────────────────────────────────
async function renderInvoices() {
  const [invoices, orders] = await Promise.all([API.getInvoices(), API.getOrders()]).catch(() => [[], []]);
  const unpaidOrders = orders.filter(o => o.status === "completed");

  document.getElementById("page-content").innerHTML = `
    <div class="page-header" style="display:flex;align-items:center;gap:16px">
      <div>
        <h2>${t("invoicesTitle")}</h2>
        <p>${invoices.length} ${t("total")} &nbsp;|&nbsp;
          <span style="color:var(--success)">${invoices.filter(i=>i.paid).length} ${t("paid")}</span> &nbsp;|&nbsp;
          <span style="color:var(--danger)">${invoices.filter(i=>!i.paid).length} ${t("unpaid")}</span>
        </p>
      </div>
      <button class="btn btn-primary" style="margin-left:auto" id="btn-add-invoice">${t("generateInvoice")}</button>
    </div>

    <div class="card">
      <div class="card-body" style="padding:0">
        <div class="table-wrap">
          <table>
            <thead><tr>
              <th>${t("thId")}</th><th>${t("thCustomer")}</th><th>${t("thOrder")}</th>
              <th>${t("thAmount")}</th><th>${t("thTax")}</th><th>${t("thTotal")}</th>
              <th>${t("thStatus")}</th><th>${t("thDate")}</th><th>${t("thActions")}</th>
            </tr></thead>
            <tbody>
              ${invoices.length ? invoices.map(inv => `
                <tr>
                  <td><strong>#${inv.id}</strong></td>
                  <td>${inv.customer_name||"—"}</td>
                  <td>#${inv.order_id}</td>
                  <td>${fmtCurrency(inv.amount)}</td>
                  <td>${fmtCurrency(inv.tax)}</td>
                  <td style="font-weight:700;color:var(--accent)">${fmtCurrency(inv.total)}</td>
                  <td><span class="badge ${inv.paid?"badge-paid":"badge-unpaid"}">${inv.paid?t("status_paid"):t("status_unpaid")}</span></td>
                  <td>${fmtDate(inv.issued_at)}</td>
                  <td>
                    <div style="display:flex;gap:6px">
                      ${!inv.paid ? `<button class="btn btn-sm btn-success inv-pay-btn" data-id="${inv.id}">${t("markPaid")}</button>` : `<span style="font-size:0.75rem;color:var(--text-muted)">${fmtDate(inv.paid_at)}</span>`}
                      <button class="btn btn-sm btn-ghost inv-view-btn" data-inv='${JSON.stringify(inv)}'>${t("viewInvoice")}</button>
                    </div>
                  </td>
                </tr>`).join("") : `<tr><td colspan="9"><div class="empty-state"><p>${t("noInvoices")}</p></div></td></tr>`}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  `;

  document.getElementById("btn-add-invoice").onclick = () => {
    openModal(t("generateTitle"), `
      <div class="form-grid">
        <div class="form-group"><label>${t("thOrder")}</label>
          <select id="inv-order">
            <option value="">${t("selectOrder")}</option>
            ${unpaidOrders.map(o=>`<option value="${o.id}">#${o.id} — ${o.customer_name} (${fmtCurrency(o.total_amount)})</option>`).join("")}
          </select>
        </div>
        <div class="form-group"><label>${t("taxRate")}</label><input id="inv-tax" type="number" step="0.5" value="5"></div>
        <div class="form-group"><label>${t("discount")}</label><input id="inv-disc" type="number" step="10" value="0"></div>
        <div class="form-group"><label>${t("paymentMethod")}</label>
          <select id="inv-pay">
            ${["cash","card","online"].map(m=>`<option value="${m}">${m}</option>`).join("")}
          </select>
        </div>
      </div>
      <div class="form-actions">
        <button class="btn btn-ghost" onclick="closeModal()">${t("cancel")}</button>
        <button class="btn btn-primary" id="inv-create-btn">${t("generate")}</button>
      </div>
    `);
    document.getElementById("inv-create-btn").onclick = async () => {
      const orderId = +document.getElementById("inv-order").value;
      if (!orderId) return showToast(t("selectOrderError"), "error");
      await API.createInvoice({
        order_id: orderId,
        tax_rate: (+document.getElementById("inv-tax").value) / 100,
        discount: +document.getElementById("inv-disc").value,
        payment_method: document.getElementById("inv-pay").value,
      });
      showToast(t("invoiceGenerated")); closeModal(); renderInvoices();
    };
  };

  document.querySelectorAll(".inv-pay-btn").forEach(b => {
    b.onclick = async () => {
      await API.markPaid(b.dataset.id, "card");
      showToast(t("invoicePaid")); renderInvoices();
    };
  });

  document.querySelectorAll(".inv-view-btn").forEach(b => {
    const inv = JSON.parse(b.dataset.inv);
    b.onclick = () => {
      openModal(`${t("invoiceTitle")} #${inv.id}`, `
        <div class="invoice-detail">
          <div class="inv-header">
            <div>
              <strong>SmartLens ERP</strong>
              <div style="color:var(--text-muted);font-size:0.8rem">${t("eyewearInvoice")}</div>
            </div>
            <div style="text-align:right">
              <div>${t("invoiceTitle")} #${inv.id}</div>
              <div style="color:var(--text-muted);font-size:0.8rem">${fmtDate(inv.issued_at)}</div>
            </div>
          </div>
          <div class="inv-row"><span>${t("thCustomer")}</span><strong>${inv.customer_name}</strong></div>
          <div class="inv-row"><span>${t("thOrder")}</span><span>#${inv.order_id}</span></div>
          <div class="inv-row"><span>${t("subTotal")}</span><span>${fmtCurrency(inv.amount)}</span></div>
          <div class="inv-row"><span>${t("thTax")} (GST)</span><span>${fmtCurrency(inv.tax)}</span></div>
          <div class="inv-row"><span>${t("discount")}</span><span>-${fmtCurrency(inv.discount)}</span></div>
          <div class="inv-row inv-total"><span>${t("thTotal")}</span><strong>${fmtCurrency(inv.total)}</strong></div>
          <div class="inv-row"><span>${t("paymentMethod")}</span><span>${inv.payment_method}</span></div>
          <div class="inv-row"><span>${t("invoiceStatus")}</span><span class="badge ${inv.paid?"badge-paid":"badge-unpaid"}">${inv.paid?t("status_paid"):t("status_unpaid")}</span></div>
        </div>
        <div class="form-actions"><button class="btn btn-ghost" onclick="closeModal()">${t("close")}</button></div>
      `);
    };
  });
}
