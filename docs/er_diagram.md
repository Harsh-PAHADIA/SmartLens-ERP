# SmartLens ERP — ER Diagram

```mermaid
erDiagram
    CUSTOMER {
        int id PK
        string name
        string email
        string phone
        string dob
        string address
        float right_eye_sphere
        float right_eye_cylinder
        int right_eye_axis
        float left_eye_sphere
        float left_eye_cylinder
        int left_eye_axis
        float pd
        string usage_pattern
        float budget
        datetime created_at
    }

    INVENTORY {
        int id PK
        string product_name
        string product_type
        string brand
        string sku
        int quantity
        float price
        int reorder_level
        string description
        string lens_type
        string frame_material
        datetime updated_at
    }

    ORDER {
        int id PK
        int customer_id FK
        int frame_id FK
        int lens_id FK
        string status
        int frame_quantity
        int lens_quantity
        string notes
        float total_amount
        datetime created_at
        datetime updated_at
    }

    INVOICE {
        int id PK
        int order_id FK
        int customer_id FK
        float amount
        float tax
        float discount
        float total
        boolean paid
        string payment_method
        datetime issued_at
        datetime paid_at
    }

    SALE {
        int id PK
        int customer_id FK
        int product_id FK
        int quantity
        float unit_price
        float total
        datetime sale_date
    }

    CUSTOMER ||--o{ ORDER : places
    CUSTOMER ||--o{ INVOICE : billed
    CUSTOMER ||--o{ SALE : makes
    INVENTORY ||--o{ SALE : "sold as"
    ORDER ||--|| INVOICE : generates
    INVENTORY ||--o{ ORDER : "frame for"
    INVENTORY ||--o{ ORDER : "lens for"
```

## Entity Descriptions

| Entity | Description |
|--------|-------------|
| **CUSTOMER** | Eyewear customer with full prescription (OD + OS), usage pattern, and budget |
| **INVENTORY** | Products: frames (material, brand) and lenses (type, coating), with stock levels |
| **ORDER** | Manufacturing job linking a customer to a frame + lens, with pipeline status |
| **INVOICE** | Financial record for a completed order, with tax, discount, and payment status |
| **SALE** | Direct product sale (without full order pipeline), used for accessories etc. |
