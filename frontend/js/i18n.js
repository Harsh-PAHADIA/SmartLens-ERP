// ── i18n — Internationalization (English / Japanese) ─────────────────────
const TRANSLATIONS = {
  en: {
    // App
    appName:        "SmartLens ERP",
    appTagline:     "Eyewear Management System",
    version:        "SmartLens ERP v1.0",
    stack:          "Flask + SQLite + HTML/JS",
    apiConnected:   "API Connected",

    // Nav sections
    navMain:        "Main",
    navOperations:  "Operations",
    navIntelligence:"Intelligence",

    // Nav items
    navDashboard:   "Dashboard",
    navCustomers:   "Customers",
    navInventory:   "Inventory",
    navOrders:      "Orders",
    navInvoices:    "Invoices",
    navAI:          "AI Recommendations",

    // Topbar subtitles
    subDashboard:   "Overview of your ERP at a glance",
    subCustomers:   "Manage customer profiles and prescriptions",
    subInventory:   "Track frames, lenses and stock levels",
    subOrders:      "Manufacturing pipeline and order tracking",
    subInvoices:    "Billing, payments and financial records",
    subAI:          "Smart lens suggestions powered by AI",

    // Dashboard
    greeting_morning:   "Good morning",
    greeting_afternoon: "Good afternoon",
    greeting_evening:   "Good evening",
    admin:              "Admin",
    dashSubtitle:       "Here is what is happening with SmartLens ERP today",
    kpiCustomers:       "Total Customers",
    kpiRevenue:         "Revenue (Paid)",
    kpiOrders:          "Total Orders",
    kpiPending:         "pending",
    kpiInventory:       "Inventory Items",
    kpiLowStock:        "low stock",
    kpiUnpaid:          "Unpaid Invoices",
    kpiCompleted:       "Completed Orders",
    alertLowStock:      "inventory items are below reorder level and need restocking.",
    viewInventory:      "View Inventory",
    chartSales:         "Sales Revenue (Last 30 Days)",
    chartOrders:        "Orders by Stage",
    recentOrders:       "Recent Orders",
    viewAll:            "View All",
    noOrders:           "No orders yet",

    // Common table headers
    thId:         "#",
    thCustomer:   "Customer",
    thStatus:     "Status",
    thAmount:     "Amount",
    thDate:       "Date",
    thActions:    "Actions",
    thPhone:      "Phone",
    thUsage:      "Usage",
    thBudget:     "Budget",
    thPrescription:"Prescription (R)",
    thSKU:        "SKU",
    thProduct:    "Product",
    thType:       "Type",
    thBrand:      "Brand",
    thQty:        "Qty",
    thPrice:      "Price",
    thStock:      "Stock",
    thOrder:      "Order",
    thTax:        "Tax",
    thTotal:      "Total",
    thPayment:    "Payment",
    thPaid:       "Paid",

    // Customers
    customersTitle:    "Customers",
    customersSub:      "Manage profiles, prescriptions and order history",
    addCustomer:       "+ Add Customer",
    editCustomer:      "Edit Customer",
    newCustomer:       "Add New Customer",
    viewRx:            "Rx",
    btnEdit:           "Edit",
    btnDelete:         "Delete",
    deleteCustomerConfirm: "Delete this customer?",
    customerDeleted:   "Customer deleted",
    customerAdded:     "Customer added!",
    customerUpdated:   "Customer updated!",
    prescriptionTitle: "Prescription",
    rightEye:          "Right Eye",
    leftEye:           "Left Eye",
    sphere:            "Sphere",
    cylinder:          "Cylinder",
    axis:              "Axis",
    pdLabel:           "PD",
    usageLabel:        "Usage",
    getRec:            "Get AI Recommendation",
    close:             "Close",
    fullName:          "Full Name",
    email:             "Email",
    phone:             "Phone",
    dob:               "Date of Birth",
    address:           "Address",
    usagePattern:      "Usage Pattern",
    budget:            "Budget (Rs.)",
    cancel:            "Cancel",
    update:            "Update",
    add:               "Add",
    save:              "Save",
    noCustomers:       "No customers yet",

    // Inventory
    inventoryTitle:    "Inventory",
    addItem:           "+ Add Item",
    editItem:          "Edit Item",
    newItem:           "Add Inventory Item",
    allTypes:          "All Types",
    lenses:            "Lenses",
    frames:            "Frames",
    accessories:       "Accessories",
    lowStockItems:     "items are below reorder level:",
    deleteItemConfirm: "Delete this item?",
    itemRemoved:       "Item removed",
    itemAdded:         "Item added!",
    itemUpdated:       "Item updated!",
    inStock:           "In Stock",
    lowStock:          "Low Stock",
    productName:       "Product Name",
    reorderLevel:      "Reorder Level",
    lensType:          "Lens Type",
    frameMaterial:     "Frame Material",
    description:       "Description",
    noInventory:       "No inventory items",

    // Orders
    ordersTitle:       "Orders",
    newOrder:          "+ New Order",
    createOrder:       "New Order",
    selectCustomer:    "Select customer...",
    selectFrame:       "No frame",
    selectLens:        "No lens",
    notes:             "Notes",
    specialInstructions:"Special instructions...",
    orderCreated:      "Order created!",
    orderMoved:        "Order moved to",
    deleteOrderConfirm:"Delete order?",
    orderDeleted:      "Order deleted",
    selectCustomerError:"Select a customer",
    noFrame:           "No frame",
    noLens:            "No lens",
    frame:             "Frame",
    lens:              "Lens",
    empty:             "Empty",
    totalOrders:       "total orders",

    // Invoices
    invoicesTitle:     "Invoices",
    generateInvoice:   "+ Generate Invoice",
    generateTitle:     "Generate Invoice",
    paid:              "paid",
    unpaid:            "unpaid",
    markPaid:          "Mark Paid",
    viewInvoice:       "View",
    invoiceGenerated:  "Invoice generated!",
    invoicePaid:       "Invoice marked as paid!",
    selectOrder:       "Select order...",
    taxRate:           "Tax Rate (%)",
    discount:          "Discount (Rs.)",
    paymentMethod:     "Payment Method",
    generate:          "Generate",
    selectOrderError:  "Select an order",
    invoiceTitle:      "Invoice",
    eyewearInvoice:    "Eyewear Invoice",
    subTotal:          "Sub-total",
    invoiceStatus:     "Status",
    noInvoices:        "No invoices yet",
    total:             "total",

    // Sales
    salesSummary:      "Sales Summary",

    // AI Recommendations
    recTitle:          "AI Lens Recommendations",
    recSub:            "Smart lens suggestions based on customer profile, prescription, and budget",
    recForCustomer:    "Recommend for Existing Customer",
    recManual:         "Manual Quick Check",
    selectCustomerRec: "Choose customer...",
    getRecommendation: "Get Recommendation",
    recommendBtn:      "Recommend",
    rightSphere:       "Right Sphere",
    leftSphere:        "Left Sphere",
    recResult:         "AI Recommendation Result",
    recLensType:       "Recommended Lens Type",
    recCoating:        "Coating",
    recTint:           "Tint",
    recFrame:          "Frame Suggestion",
    recPriceRange:     "Estimated Price Range",
    recAge:            "Customer Age",
    recMaxSphere:      "Max Sphere Power",
    confidence:        "Confidence Score",
    reasoning:         "Reasoning:",
    years:             "years",

    // Status labels
    status_pending:       "Pending",
    status_polishing:     "Polishing",
    status_fitting:       "Fitting",
    status_quality_check: "Quality Check",
    status_completed:     "Completed",
    status_cancelled:     "Cancelled",
    status_paid:          "Paid",
    status_unpaid:        "Unpaid",

    // Misc
    loading:           "Loading...",
    confirm:           "Confirm",
    currency:          "Rs.",
  },

  jp: {
    // App
    appName:        "SmartLens ERP",
    appTagline:     "眼鏡業務管理システム",
    version:        "SmartLens ERP v1.0",
    stack:          "Flask + SQLite + HTML/JS",
    apiConnected:   "API 接続済",

    // Nav sections
    navMain:        "メイン",
    navOperations:  "業務",
    navIntelligence:"インテリジェンス",

    // Nav items
    navDashboard:   "ダッシュボード",
    navCustomers:   "顧客",
    navInventory:   "在庫",
    navOrders:      "注文",
    navInvoices:    "請求書",
    navAI:          "AIレコメンド",

    // Topbar subtitles
    subDashboard:   "ERPの概要を一目で確認",
    subCustomers:   "顧客プロファイルと処方箋の管理",
    subInventory:   "フレームとレンズの在庫追跡",
    subOrders:      "製造パイプラインと注文追跡",
    subInvoices:    "請求、支払い、財務記録",
    subAI:          "AIによるスマートレンズ提案",

    // Dashboard
    greeting_morning:   "おはようございます",
    greeting_afternoon: "こんにちは",
    greeting_evening:   "こんばんは",
    admin:              "管理者",
    dashSubtitle:       "本日のSmartLens ERP状況",
    kpiCustomers:       "顧客数",
    kpiRevenue:         "売上（支払済）",
    kpiOrders:          "注文総数",
    kpiPending:         "保留中",
    kpiInventory:       "在庫数",
    kpiLowStock:        "在庫不足",
    kpiUnpaid:          "未払い請求書",
    kpiCompleted:       "完了注文",
    alertLowStock:      "件の在庫が発注点を下回っています。",
    viewInventory:      "在庫を確認",
    chartSales:         "売上推移（過去30日）",
    chartOrders:        "ステージ別注文",
    recentOrders:       "最近の注文",
    viewAll:            "全表示",
    noOrders:           "注文がありません",

    // Common table headers
    thId:         "番号",
    thCustomer:   "顧客",
    thStatus:     "状態",
    thAmount:     "金額",
    thDate:       "日付",
    thActions:    "操作",
    thPhone:      "電話",
    thUsage:      "用途",
    thBudget:     "予算",
    thPrescription:"処方箋（右）",
    thSKU:        "SKU",
    thProduct:    "商品",
    thType:       "種類",
    thBrand:      "ブランド",
    thQty:        "数量",
    thPrice:      "価格",
    thStock:      "在庫状況",
    thOrder:      "注文",
    thTax:        "税",
    thTotal:      "合計",
    thPayment:    "支払い",
    thPaid:       "支払済",

    // Customers
    customersTitle:    "顧客",
    customersSub:      "顧客プロファイル・処方箋・注文履歴の管理",
    addCustomer:       "+ 顧客追加",
    editCustomer:      "顧客編集",
    newCustomer:       "新規顧客追加",
    viewRx:            "Rx",
    btnEdit:           "編集",
    btnDelete:         "削除",
    deleteCustomerConfirm: "この顧客を削除しますか？",
    customerDeleted:   "顧客を削除しました",
    customerAdded:     "顧客を追加しました",
    customerUpdated:   "顧客情報を更新しました",
    prescriptionTitle: "処方箋",
    rightEye:          "右目",
    leftEye:           "左目",
    sphere:            "球面度数",
    cylinder:          "乱視度数",
    axis:              "軸",
    pdLabel:           "PD",
    usageLabel:        "用途",
    getRec:            "AIレコメンドを取得",
    close:             "閉じる",
    fullName:          "氏名",
    email:             "メールアドレス",
    phone:             "電話番号",
    dob:               "生年月日",
    address:           "住所",
    usagePattern:      "使用目的",
    budget:            "予算（Rs.）",
    cancel:            "キャンセル",
    update:            "更新",
    add:               "追加",
    save:              "保存",
    noCustomers:       "顧客がいません",

    // Inventory
    inventoryTitle:    "在庫",
    addItem:           "+ 商品追加",
    editItem:          "商品編集",
    newItem:           "在庫商品追加",
    allTypes:          "全種類",
    lenses:            "レンズ",
    frames:            "フレーム",
    accessories:       "アクセサリー",
    lowStockItems:     "件が発注点を下回っています：",
    deleteItemConfirm: "この商品を削除しますか？",
    itemRemoved:       "商品を削除しました",
    itemAdded:         "商品を追加しました",
    itemUpdated:       "商品を更新しました",
    inStock:           "在庫あり",
    lowStock:          "在庫不足",
    productName:       "商品名",
    reorderLevel:      "発注点",
    lensType:          "レンズ種類",
    frameMaterial:     "フレーム素材",
    description:       "説明",
    noInventory:       "在庫がありません",

    // Orders
    ordersTitle:       "注文",
    newOrder:          "+ 新規注文",
    createOrder:       "新規注文",
    selectCustomer:    "顧客を選択...",
    selectFrame:       "フレームなし",
    selectLens:        "レンズなし",
    notes:             "備考",
    specialInstructions:"特別な指示...",
    orderCreated:      "注文を作成しました",
    orderMoved:        "注文を移動しました：",
    deleteOrderConfirm:"注文を削除しますか？",
    orderDeleted:      "注文を削除しました",
    selectCustomerError:"顧客を選択してください",
    noFrame:           "フレームなし",
    noLens:            "レンズなし",
    frame:             "フレーム",
    lens:              "レンズ",
    empty:             "空",
    totalOrders:       "注文合計",

    // Invoices
    invoicesTitle:     "請求書",
    generateInvoice:   "+ 請求書作成",
    generateTitle:     "請求書生成",
    paid:              "支払済",
    unpaid:            "未払い",
    markPaid:          "支払済にする",
    viewInvoice:       "表示",
    invoiceGenerated:  "請求書を生成しました",
    invoicePaid:       "支払済にしました",
    selectOrder:       "注文を選択...",
    taxRate:           "税率（%）",
    discount:          "割引（Rs.）",
    paymentMethod:     "支払方法",
    generate:          "生成",
    selectOrderError:  "注文を選択してください",
    invoiceTitle:      "請求書",
    eyewearInvoice:    "眼鏡業務 請求書",
    subTotal:          "小計",
    invoiceStatus:     "状態",
    noInvoices:        "請求書がありません",
    total:             "合計",

    // Sales
    salesSummary:      "売上サマリー",

    // AI Recommendations
    recTitle:          "AIレンズレコメンド",
    recSub:            "顧客プロファイル・処方箋・予算に基づくスマートレンズ提案",
    recForCustomer:    "既存顧客向けレコメンド",
    recManual:         "手動クイックチェック",
    selectCustomerRec: "顧客を選択...",
    getRecommendation: "レコメンドを取得",
    recommendBtn:      "提案する",
    rightSphere:       "右目 球面度数",
    leftSphere:        "左目 球面度数",
    recResult:         "AIレコメンド結果",
    recLensType:       "推奨レンズ種類",
    recCoating:        "コーティング",
    recTint:           "色調",
    recFrame:          "フレーム提案",
    recPriceRange:     "推定価格帯",
    recAge:            "顧客年齢",
    recMaxSphere:      "最大球面度数",
    confidence:        "信頼スコア",
    reasoning:         "根拠：",
    years:             "歳",

    // Status labels
    status_pending:       "保留中",
    status_polishing:     "研磨中",
    status_fitting:       "フィッティング",
    status_quality_check: "品質確認",
    status_completed:     "完了",
    status_cancelled:     "キャンセル",
    status_paid:          "支払済",
    status_unpaid:        "未払い",

    // Misc
    loading:           "読み込み中...",
    confirm:           "確認",
    currency:          "Rs.",
  }
};

// ── Current language state ─────────────────────────────────────────────────
let currentLang = localStorage.getItem("sl_lang") || "en";

function t(key) {
  return (TRANSLATIONS[currentLang] && TRANSLATIONS[currentLang][key])
    || TRANSLATIONS["en"][key]
    || key;
}

function setLang(lang) {
  currentLang = lang;
  localStorage.setItem("sl_lang", lang);
  // Re-render current page and sidebar/topbar
  updateStaticText();
  if (typeof navigate === "function") navigate(currentPage || "dashboard");
}

function updateStaticText() {
  // Sidebar brand
  const brandTag = document.querySelector(".sidebar-brand p");
  if (brandTag) brandTag.textContent = t("appTagline");

  const footerLines = document.querySelectorAll(".sidebar-footer div");
  if (footerLines[0]) footerLines[0].textContent = t("version");
  if (footerLines[1]) footerLines[1].textContent = t("stack");

  // Nav labels
  const navSections = document.querySelectorAll(".nav-section-label");
  const sectionKeys = ["navMain", "navOperations", "navIntelligence"];
  navSections.forEach((el, i) => { if (sectionKeys[i]) el.textContent = t(sectionKeys[i]); });

  // Nav items
  document.querySelectorAll(".nav-item[data-page]").forEach(el => {
    const pageNavMap = {
      dashboard: "navDashboard",
      customers: "navCustomers",
      inventory: "navInventory",
      orders:    "navOrders",
      invoices:  "navInvoices",
      recommendations: "navAI",
    };
    const key = pageNavMap[el.dataset.page];
    if (key) el.querySelector(".nav-label").textContent = t(key);
  });

  // API badge
  const apiBadge = document.getElementById("api-badge");
  if (apiBadge) apiBadge.textContent = t("apiConnected");

  // Lang toggle buttons
  document.querySelectorAll(".lang-btn").forEach(b => {
    b.classList.toggle("active", b.dataset.lang === currentLang);
  });
}
