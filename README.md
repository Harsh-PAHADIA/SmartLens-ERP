# SmartLens ERP

A **production-grade, full-stack Eyewear Industry ERP System** built with Python (Flask) + Vanilla HTML/CSS/JS.

It manages the complete lifecycle of an optical business: from customer prescriptions and lens inventory to manufacturing order pipelines, invoicing, and AI-assisted lens recommendations.

---

## Features

| Module | Capabilities |
|--------|-------------|
| **Customers** | Profiles with full Rx (sphere, cylinder, axis, PD), usage pattern, budget |
| **Inventory** | Frames & lenses with SKU, brand, type, reorder alerts |
| **Orders** | 6-stage manufacturing pipeline: Pending → Polishing → Fitting → QC → Completed |
| **Invoices** | Auto-generated from orders, tax/discount support, mark-paid workflow |
| **AI Recommendations** | Rule-based engine: suggests lens type, coating, frame based on age/Rx/usage/budget |
| **Dashboard** | KPI cards, Chart.js revenue trend + orders donut chart |

---

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | HTML5, CSS3 (custom design system), Vanilla JS, Chart.js |
| Backend | Python 3.11, Flask 2.3, Flask-SQLAlchemy, Flask-CORS |
| Database | SQLite (dev) — switchable to PostgreSQL via `DATABASE_URL` env var |
| Deployment | Docker, AWS ECS + ECR |
| CI/CD | GitHub Actions |

---

## Quick Start (Local)

### 1. Clone and set up environment
```bash
cd SmartLens-ERP
python -m venv venv
source venv/bin/activate          # Mac/Linux
# venv\Scripts\activate           # Windows
pip install -r requirements.txt
```

### 2. Start the backend
```bash
python backend/app.py
# API running at http://127.0.0.1:5000
# Demo data is automatically seeded on first run
```

### 3. Open the frontend
Open `frontend/index.html` in your browser (or serve it via Live Server).

> **Tip:** Use VS Code's [Live Server](https://marketplace.visualstudio.com/items?itemName=ritwickdey.LiveServer) extension for best results.

---

## Docker

```bash
docker-compose up --build
# App: http://localhost:5000
```

---

## Project Structure

```
SmartLens-ERP/
├── README.md
├── requirements.txt
├── docker-compose.yml
├── docs/
│   ├── er_diagram.md          # Mermaid ER diagram
│   └── api_spec.md            # Full REST API documentation
├── .github/workflows/
│   └── deploy.yml             # AWS ECR + ECS CI/CD pipeline
├── frontend/
│   ├── index.html             # SPA shell (sidebar + modal + toast)
│   ├── assets/css/style.css   # Full dark-theme design system
│   └── js/
│       ├── api.js             # Centralized API service layer
│       ├── router.js          # SPA router + toast + modal helpers
│       ├── dashboard.js       # KPI cards + Chart.js charts
│       ├── customers.js       # Customer table + Rx viewer + CRUD
│       ├── inventory.js       # Inventory grid + low-stock alerts + CRUD
│       ├── orders.js          # Kanban pipeline + status transitions
│       ├── invoices.js        # Invoice table + generate + mark paid
│       └── recommendations.js # AI recommendation form + result display
├── backend/
│   ├── app.py                 # Flask app + blueprint registration
│   ├── models/
│   │   ├── __init__.py        # db = SQLAlchemy()
│   │   ├── customer.py        # Customer + prescription fields
│   │   ├── inventory.py       # Inventory + low-stock method
│   │   ├── order.py           # Order + 6-stage status
│   │   ├── invoice.py         # Invoice + payment tracking
│   │   └── sales.py           # Sale + inventory FK
│   ├── routes/
│   │   ├── customers.py       # GET/POST/PUT/DELETE
│   │   ├── inventory.py       # CRUD + /low-stock endpoint
│   │   ├── orders.py          # CRUD + PATCH /status
│   │   ├── invoices.py        # CRUD + PATCH /pay
│   │   ├── sales.py           # GET/POST + /summary
│   │   ├── recommendations.py # GET /customer + POST /manual
│   │   └── dashboard.py       # /stats + /recent-orders + /sales-trend
│   ├── services/
│   │   └── recommendation.py  # AI engine (age/Rx/usage/budget rules)
│   └── database/
│       └── seed.py            # Demo data: 5 customers, 9 items, orders, invoices
└── deploy/
    ├── Dockerfile             # python:3.11-slim, curl, pip
    └── task-definition.json   # AWS ECS container config
```

---

## API Overview

See [`docs/api_spec.md`](docs/api_spec.md) for full documentation.

| Route | Description |
|-------|-------------|
| `GET /api/dashboard/stats` | KPI summary |
| `GET /api/customers/` | All customers |
| `GET /api/inventory/low-stock` | Low stock alerts |
| `PATCH /api/orders/{id}/status` | Advance order status |
| `POST /api/recommendations/manual` | AI recommendation |

---

## AWS Deployment

1. Add secrets to GitHub: `AWS_ACCESS_KEY_ID`, `AWS_SECRET_ACCESS_KEY`
2. Update `deploy.yml` with your ECR repo, ECS cluster/service names
3. Push to `main` branch → automatic build + deploy

---

## ER Diagram

See [`docs/er_diagram.md`](docs/er_diagram.md) — Mermaid diagram covering all 5 entities and their relationships.