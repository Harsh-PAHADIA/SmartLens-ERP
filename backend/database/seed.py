from models import db, Customer, Inventory, Order, Invoice, Sale
from datetime import datetime, timedelta
import random


def seed_data(app):
    with app.app_context():
        if Customer.query.count() > 0:
            print("Database already seeded. Skipping.")
            return

        print("Seeding database with demo data...")

        # --- Customers ---
        customers = [
            Customer(name="Aisha Raza", email="aisha@email.com", phone="9876543210",
                     dob="1985-06-15", address="12-A, Model Town, Lahore",
                     right_eye_sphere=-2.5, right_eye_cylinder=-0.5, right_eye_axis=90,
                     left_eye_sphere=-2.0, left_eye_cylinder=-0.25, left_eye_axis=85,
                     pd=62.0, usage_pattern="computer", budget=3500),
            Customer(name="Ahmed Khan", email="ahmed@email.com", phone="9812345678",
                     dob="1972-03-22", address="5, DHA Phase 5, Karachi",
                     right_eye_sphere=-1.0, right_eye_cylinder=0.0, right_eye_axis=0,
                     left_eye_sphere=-0.75, left_eye_cylinder=-0.25, left_eye_axis=10,
                     pd=64.0, usage_pattern="driving", budget=7000),
            Customer(name="Sana Malik", email="sana@email.com", phone="9923456789",
                     dob="1998-11-30", address="23-B, Gulberg III, Lahore",
                     right_eye_sphere=-4.0, right_eye_cylinder=-1.0, right_eye_axis=180,
                     left_eye_sphere=-3.75, left_eye_cylinder=-0.75, left_eye_axis=175,
                     pd=60.0, usage_pattern="general", budget=2000),
            Customer(name="Ali Hassan", email="ali@email.com", phone="9734567890",
                     dob="1960-07-04", address="Clifton Block 2, Karachi",
                     right_eye_sphere=+2.0, right_eye_cylinder=+0.5, right_eye_axis=90,
                     left_eye_sphere=+1.75, left_eye_cylinder=0.0, left_eye_axis=0,
                     pd=65.0, usage_pattern="reading", budget=5500),
            Customer(name="Fatima Noor", email="fatima@email.com", phone="9645678901",
                     dob="1990-04-18", address="G-11, Islamabad",
                     right_eye_sphere=-1.5, right_eye_cylinder=-0.25, right_eye_axis=20,
                     left_eye_sphere=-1.25, left_eye_cylinder=0.0, left_eye_axis=0,
                     pd=61.5, usage_pattern="computer", budget=4000),
        ]
        db.session.add_all(customers)
        db.session.commit()

        # --- Inventory ---
        items = [
            # Frames
            Inventory(product_name="Ray-Ban Classic Wayfarer", product_type="frame", brand="Ray-Ban",
                      sku="FB-RB001", quantity=12, price=3500, reorder_level=3, frame_material="acetate",
                      description="Iconic wayfarer frame in glossy black"),
            Inventory(product_name="Titan Beta Rimless", product_type="frame", brand="Titan",
                      sku="FB-TT002", quantity=4, price=6200, reorder_level=5, frame_material="titanium",
                      description="Ultra-lightweight titanium rimless frame"),
            Inventory(product_name="Lenskart Blue Metal Full-Rim", product_type="frame", brand="Lenskart",
                      sku="FB-LK003", quantity=20, price=1800, reorder_level=8, frame_material="metal",
                      description="Slim full-rim metal frame in matte blue"),
            Inventory(product_name="Vincent Chase Acetate Half-Rim", product_type="frame", brand="Vincent Chase",
                      sku="FB-VC004", quantity=2, price=2200, reorder_level=4, frame_material="acetate",
                      description="Classic half-rim acetate in tortoise brown"),
            # Lenses
            Inventory(product_name="Essilor Crizal Single Vision", product_type="lens", brand="Essilor",
                      sku="LN-ES001", quantity=50, price=1200, reorder_level=10, lens_type="single-vision",
                      description="Anti-reflective single vision lens with UV protection"),
            Inventory(product_name="Zeiss Progressive SmartLife", product_type="lens", brand="Zeiss",
                      sku="LN-ZS002", quantity=15, price=8500, reorder_level=5, lens_type="progressive",
                      description="Premium progressive lens for presbyopia"),
            Inventory(product_name="BluTech Blue-Cut Lens", product_type="lens", brand="BluTech",
                      sku="LN-BT003", quantity=3, price=2200, reorder_level=8, lens_type="blue-cut",
                      description="Blue light filtering lens for digital screen users"),
            Inventory(product_name="Transitions Photochromic", product_type="lens", brand="Transitions",
                      sku="LN-TR004", quantity=18, price=3800, reorder_level=6, lens_type="photochromic",
                      description="Darkens automatically in sunlight, clear indoors"),
            Inventory(product_name="Hoya High-Index 1.67", product_type="lens", brand="Hoya",
                      sku="LN-HY005", quantity=22, price=4500, reorder_level=5, lens_type="high-index",
                      description="Ultra-thin high index lens for strong prescriptions"),
        ]
        db.session.add_all(items)
        db.session.commit()

        # --- Orders ---
        statuses = ["pending", "polishing", "fitting", "quality_check", "completed"]
        orders = []
        for i, customer in enumerate(customers):
            frame = items[i % 4]
            lens = items[4 + (i % 5)]
            total = frame.price + lens.price
            order = Order(
                customer_id=customer.id,
                frame_id=frame.id,
                lens_id=lens.id,
                frame_quantity=1,
                lens_quantity=1,
                notes=f"Standard order for {customer.name}",
                total_amount=round(total, 2),
                status=statuses[i % len(statuses)],
                created_at=datetime.utcnow() - timedelta(days=i * 3),
            )
            orders.append(order)
        db.session.add_all(orders)
        db.session.commit()

        # --- Invoices ---
        for order in orders[:3]:
            invoice = Invoice(
                order_id=order.id,
                customer_id=order.customer_id,
                amount=order.total_amount,
                tax=round(order.total_amount * 0.05, 2),
                discount=0.0,
                total=round(order.total_amount * 1.05, 2),
                paid=(order.status == "completed"),
                payment_method="card",
                paid_at=datetime.utcnow() if order.status == "completed" else None,
            )
            db.session.add(invoice)

        # --- Sales ---
        for i, customer in enumerate(customers):
            sale = Sale(
                customer_id=customer.id,
                product_id=items[4 + (i % 5)].id,
                quantity=1,
                unit_price=items[4 + (i % 5)].price,
                total=items[4 + (i % 5)].price,
                sale_date=datetime.utcnow() - timedelta(days=random.randint(1, 30)),
            )
            db.session.add(sale)

        db.session.commit()
        print("Demo data seeded successfully!")
