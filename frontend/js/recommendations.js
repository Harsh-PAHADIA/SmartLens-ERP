// ── AI Recommendations page ───────────────────────────────────────────────
async function renderRecommendations() {
  const customers = await API.getCustomers().catch(() => []);

  document.getElementById("page-content").innerHTML = `
    <div class="page-header">
      <h2>${t("recTitle")}</h2>
      <p>${t("recSub")}</p>
    </div>

    <div class="grid-2">
      <div class="card">
        <div class="card-header"><h3>${t("recForCustomer")}</h3></div>
        <div class="card-body">
          <div class="form-group">
            <label>${t("thCustomer")}</label>
            <select id="rec-customer">
              <option value="">${t("selectCustomerRec")}</option>
              ${customers.map(c => `<option value="${c.id}">${c.name} — ${c.usage_pattern}, Rs.${c.budget}</option>`).join("")}
            </select>
          </div>
          <div style="margin-top:16px">
            <button class="btn btn-primary" id="btn-rec-customer">${t("getRecommendation")}</button>
          </div>
        </div>
      </div>

      <div class="card">
        <div class="card-header"><h3>${t("recManual")}</h3></div>
        <div class="card-body">
          <div class="form-grid">
            <div class="form-group"><label>${t("dob")}</label><input id="m-dob" type="date"></div>
            <div class="form-group"><label>${t("usagePattern")}</label>
              <select id="m-usage">
                ${["general","computer","driving","reading"].map(u=>`<option value="${u}">${u}</option>`).join("")}
              </select>
            </div>
            <div class="form-group"><label>${t("rightSphere")}</label><input id="m-rs" type="number" step="0.25" value="-2.0"></div>
            <div class="form-group"><label>${t("leftSphere")}</label><input id="m-ls" type="number" step="0.25" value="-1.75"></div>
            <div class="form-group" style="grid-column:1/-1"><label>${t("budget")}</label><input id="m-budget" type="number" step="100" value="3000"></div>
          </div>
          <div style="margin-top:12px">
            <button class="btn btn-primary" id="btn-rec-manual">${t("recommendBtn")}</button>
          </div>
        </div>
      </div>
    </div>

    <div id="rec-result"></div>
  `;

  document.getElementById("btn-rec-customer").onclick = async () => {
    const id = document.getElementById("rec-customer").value;
    if (!id) return showToast(t("selectCustomerError"), "error");
    const res = await API.recommend(id).catch(() => null);
    if (res) renderRecommendationResult(res);
  };

  document.getElementById("btn-rec-manual").onclick = async () => {
    const payload = {
      dob: document.getElementById("m-dob").value,
      usage_pattern: document.getElementById("m-usage").value,
      right_eye_sphere: +document.getElementById("m-rs").value,
      left_eye_sphere:  +document.getElementById("m-ls").value,
      budget: +document.getElementById("m-budget").value,
    };
    const res = await API.recommendManual(payload).catch(() => null);
    if (res) renderRecommendationResult(res);
  };
}

function renderRecommendationResult(res) {
  document.getElementById("rec-result").innerHTML = `
    <div class="ai-result">
      <h3>${t("recResult")}</h3>
      <div class="ai-row"><span class="ai-key">${t("recLensType")}</span><span class="ai-val" style="color:var(--accent)">${res.recommended_lens_type}</span></div>
      <div class="ai-row"><span class="ai-key">${t("recCoating")}</span><span class="ai-val">${res.recommended_coating}</span></div>
      <div class="ai-row"><span class="ai-key">${t("recTint")}</span><span class="ai-val">${res.recommended_tint}</span></div>
      <div class="ai-row"><span class="ai-key">${t("recFrame")}</span><span class="ai-val">${res.recommended_frame}</span></div>
      <div class="ai-row"><span class="ai-key">${t("recPriceRange")}</span><span class="ai-val" style="color:var(--success)">${res.estimated_price_range}</span></div>
      <div class="ai-row"><span class="ai-key">${t("recAge")}</span><span class="ai-val">${res.customer_profile.age} ${t("years")}</span></div>
      <div class="ai-row"><span class="ai-key">${t("recMaxSphere")}</span><span class="ai-val">${res.customer_profile.max_sphere}D</span></div>

      <div class="ai-confidence">
        <span class="score">${Math.round(res.confidence_score * 100)}%</span>
        <div>
          <div style="font-weight:600;font-size:0.85rem">${t("confidence")}</div>
          <div class="progress-bar" style="width:200px;margin-top:4px">
            <div class="progress-fill" style="width:${res.confidence_score*100}%"></div>
          </div>
        </div>
      </div>

      <div class="ai-reasons">
        <div style="font-size:0.78rem;color:var(--text-muted);margin-bottom:8px">${t("reasoning")}</div>
        <ul>${res.reasons.map(r=>`<li>${r}</li>`).join("")}</ul>
      </div>
    </div>
  `;
}
