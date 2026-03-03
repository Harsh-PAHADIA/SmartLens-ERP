# SmartLens ERP — REST API Specification

Base URL: `http://localhost:5000/api`

---

## Customers `/api/customers`

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET    | `/`      | List all customers |
| GET    | `/{id}`  | Get single customer with prescription |
| POST   | `/`      | Create customer (with prescription) |
| PUT    | `/{id}`  | Update customer |
| DELETE | `/{id}`  | Delete customer |

**POST body example:**
```json
{
  "name": "Aisha Raza",
  "email": "aisha@email.com",
  "phone": "9876543210",
  "dob": "1985-06-15",
  "prescription": {
    "right_eye": { "sphere": -2.5, "cylinder": -0.5, "axis": 90 },
    "left_eye":  { "sphere": -2.0, "cylinder": -0.25, "axis": 85 },
    "pd": 62.0
  },
  "usage_pattern": "computer",
  "budget": 3500
}
```

---

## Inventory `/api/inventory`

| Method | Endpoint      | Description |
|--------|---------------|-------------|
| GET    | `/`           | List all items (optional `?type=lens\|frame`) |
| GET    | `/low-stock`  | Items at or below reorder level |
| GET    | `/{id}`       | Get single item |
| POST   | `/`           | Add inventory item |
| PUT    | `/{id}`       | Update item |
| DELETE | `/{id}`       | Delete item |

---

## Orders `/api/orders`

| Method | Endpoint          | Description |
|--------|-------------------|-------------|
| GET    | `/`               | All orders (optional `?status=pending`) |
| GET    | `/{id}`           | Single order detail |
| POST   | `/`               | Create order |
| PATCH  | `/{id}/status`    | Advance pipeline status |
| DELETE | `/{id}`           | Delete order |

**Valid statuses:** `pending` → `polishing` → `fitting` → `quality_check` → `completed` → `cancelled`

---

## Invoices `/api/invoices`

| Method | Endpoint        | Description |
|--------|-----------------|-------------|
| GET    | `/`             | All invoices |
| GET    | `/{id}`         | Single invoice |
| POST   | `/`             | Generate invoice from order |
| PATCH  | `/{id}/pay`     | Mark invoice as paid |

---

## Sales `/api/sales`

| Method | Endpoint    | Description |
|--------|-------------|-------------|
| GET    | `/`         | All sales records |
| GET    | `/summary`  | Totals and averages |
| POST   | `/`         | Create sale (auto-deducts inventory) |

---

## AI Recommendations `/api/recommendations`

| Method | Endpoint      | Description |
|--------|---------------|-------------|
| GET    | `/{customer_id}` | Recommend lens for existing customer |
| POST   | `/manual`     | Recommend with manual input |

**POST /manual body:**
```json
{
  "dob": "1985-06-15",
  "usage_pattern": "computer",
  "right_eye_sphere": -2.5,
  "left_eye_sphere": -2.0,
  "budget": 3500
}
```

**Response:**
```json
{
  "recommended_lens_type": "single-vision",
  "recommended_coating": "blue-cut",
  "recommended_tint": "clear",
  "recommended_frame": "Metal frame (lightweight & stylish)",
  "estimated_price_range": "Rs. 2000 - Rs. 4500",
  "confidence_score": 0.75,
  "reasons": ["Blue-cut coating recommended for screen use"]
}
```

---

## Dashboard `/api/dashboard`

| Method | Endpoint         | Description |
|--------|------------------|-------------|
| GET    | `/stats`         | KPI summary (customers, revenue, orders, etc.) |
| GET    | `/recent-orders` | Last 10 orders |
| GET    | `/sales-trend`   | Daily revenue last 30 days |
