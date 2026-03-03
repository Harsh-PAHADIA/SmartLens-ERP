// ── Dashboard page ────────────────────────────────────────────────────────
async function renderDashboard() {
  const [stats, recent, trend] = await Promise.all([
    API.getStats(), API.getRecentOrders(), API.getSalesTrend()
  ]).catch(() => [{}, [], { trend: [] }]);

  const trendData = trend.trend || [];
  const oStatus   = stats.orders_by_status || {};

  document.getElementById("page-content").innerHTML = `
    <div class="page-header">
      <h2>${t("greeting_" + getGreeting())}, ${t("admin")}</h2>
      <p>${t("dashSubtitle")}</p>
    </div>

    <div class="kpi-grid">
      <div class="kpi-card" style="--card-color:#3b82f6">
        <div class="kpi-icon-box"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/></svg></div>
        <div class="kpi-value">${stats.customers ?? 0}</div>
        <div class="kpi-label">${t("kpiCustomers")}</div>
      </div>
      <div class="kpi-card" style="--card-color:#10b981">
        <div class="kpi-icon-box"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="12" y1="1" x2="12" y2="23"/><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/></svg></div>
        <div class="kpi-value" style="font-size:1.3rem">${fmtCurrency(stats.total_revenue)}</div>
        <div class="kpi-label">${t("kpiRevenue")}</div>
      </div>
      <div class="kpi-card" style="--card-color:#f59e0b">
        <div class="kpi-icon-box"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M9 5H7a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2h-2"/><rect x="9" y="3" width="6" height="4" rx="2"/></svg></div>
        <div class="kpi-value">${stats.total_orders ?? 0}</div>
        <div class="kpi-label">${t("kpiOrders")}</div>
        <div class="kpi-sub">${stats.pending_orders ?? 0} ${t("kpiPending")}</div>
      </div>
      <div class="kpi-card" style="--card-color:#06b6d4">
        <div class="kpi-icon-box"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/></svg></div>
        <div class="kpi-value">${stats.inventory_items ?? 0}</div>
        <div class="kpi-label">${t("kpiInventory")}</div>
        ${stats.low_stock_alerts ? `<div class="kpi-sub" style="color:var(--danger)">${stats.low_stock_alerts} ${t("kpiLowStock")}</div>` : ""}
      </div>
      <div class="kpi-card" style="--card-color:#ef4444">
        <div class="kpi-icon-box"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><line x1="16" y1="13" x2="8" y2="13"/></svg></div>
        <div class="kpi-value">${stats.unpaid_invoices ?? 0}</div>
        <div class="kpi-label">${t("kpiUnpaid")}</div>
      </div>
      <div class="kpi-card" style="--card-color:#10b981">
        <div class="kpi-icon-box"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="20 6 9 17 4 12"/></svg></div>
        <div class="kpi-value">${stats.completed_orders ?? 0}</div>
        <div class="kpi-label">${t("kpiCompleted")}</div>
      </div>
    </div>

    ${stats.low_stock_alerts > 0 ? `
    <div class="alert-bar">
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>
      <strong>${stats.low_stock_alerts} ${t("alertLowStock")}</strong>
      <button class="btn btn-sm btn-ghost" style="margin-left:auto" onclick="navigate('inventory')">${t("viewInventory")}</button>
    </div>` : ""}

    <div class="grid-2">
      <div class="card">
        <div class="card-header"><h3>${t("chartSales")}</h3></div>
        <div class="card-body"><div class="chart-container"><canvas id="salesChart"></canvas></div></div>
      </div>
      <div class="card">
        <div class="card-header"><h3>${t("chartOrders")}</h3></div>
        <div class="card-body"><div class="chart-container"><canvas id="ordersChart"></canvas></div></div>
      </div>
    </div>

    <div class="card">
      <div class="card-header">
        <h3>${t("recentOrders")}</h3>
        <button class="btn btn-sm btn-ghost" onclick="navigate('orders')">${t("viewAll")}</button>
      </div>
      <div class="card-body" style="padding:0">
        <div class="table-wrap">
          <table>
            <thead><tr><th>${t("thId")}</th><th>${t("thCustomer")}</th><th>${t("thStatus")}</th><th>${t("thAmount")}</th><th>${t("thDate")}</th></tr></thead>
            <tbody>
              ${recent.length ? recent.map(o => `
                <tr>
                  <td><strong>#${o.id}</strong></td>
                  <td>${o.customer_name || "—"}</td>
                  <td>${statusBadge(o.status)}</td>
                  <td>${fmtCurrency(o.total_amount)}</td>
                  <td>${fmtDate(o.created_at)}</td>
                </tr>`).join("") : `<tr><td colspan="5"><div class="empty-state"><div class="empty-icon">—</div><p>${t("noOrders")}</p></div></td></tr>`}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  `;

  if (trendData.length && window.Chart) {
    new Chart(document.getElementById("salesChart").getContext("2d"), {
      type: "line",
      data: {
        labels: trendData.map(d => d.date),
        datasets: [{ label: t("kpiRevenue"), data: trendData.map(d => d.revenue),
          borderColor: "#3b82f6", backgroundColor: "rgba(59,130,246,0.1)",
          fill: true, tension: 0.4, pointRadius: 3, pointBackgroundColor: "#3b82f6" }]
      },
      options: chartOptions("Rs.")
    });
  }
  if (Object.keys(oStatus).length && window.Chart) {
    new Chart(document.getElementById("ordersChart").getContext("2d"), {
      type: "doughnut",
      data: {
        labels: Object.keys(oStatus).map(s => t("status_" + s)),
        datasets: [{ data: Object.values(oStatus),
          backgroundColor: ["#f59e0b","#06b6d4","#a78bfa","#fb923c","#10b981","#ef4444"],
          borderColor: "#111827", borderWidth: 2 }]
      },
      options: { ...chartOptions(), cutout: "65%",
        plugins: { legend: { position: "right", labels: { color: "#94a3b8", font: { size: 11 } } } } }
    });
  }
}

function getGreeting() {
  const h = new Date().getHours();
  return h < 12 ? "morning" : h < 17 ? "afternoon" : "evening";
}
function chartOptions(prefix = "") {
  return {
    responsive: true, maintainAspectRatio: false,
    plugins: { legend: { display: false }, tooltip: {
      backgroundColor: "#1a2236", borderColor: "#1e3a5f", borderWidth: 1,
      titleColor: "#f1f5f9", bodyColor: "#94a3b8",
      callbacks: { label: ctx => ` ${prefix}${ctx.parsed.y ?? ctx.parsed}` }
    }},
    scales: {
      x: { grid: { color: "rgba(255,255,255,0.04)" }, ticks: { color: "#475569", font: { size: 10 } } },
      y: { grid: { color: "rgba(255,255,255,0.04)" }, ticks: { color: "#475569", font: { size: 10 } } },
    }
  };
}
