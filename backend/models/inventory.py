from . import db
from datetime import datetime


class Inventory(db.Model):
    __tablename__ = "inventory"

    id = db.Column(db.Integer, primary_key=True)
    product_name = db.Column(db.String(150), nullable=False)
    product_type = db.Column(db.String(50), default="lens")  # frame / lens / accessory
    brand = db.Column(db.String(100))
    sku = db.Column(db.String(50), unique=True)
    quantity = db.Column(db.Integer, default=0)
    price = db.Column(db.Float, default=0.0)
    reorder_level = db.Column(db.Integer, default=5)
    description = db.Column(db.Text)
    lens_type = db.Column(db.String(50))  # single-vision / bifocal / progressive / blue-cut / photochromic
    frame_material = db.Column(db.String(50))  # metal / acetate / titanium / rimless
    updated_at = db.Column(db.DateTime, default=datetime.utcnow, onupdate=datetime.utcnow)

    def is_low_stock(self):
        return self.quantity <= self.reorder_level

    def to_dict(self):
        return {
            "id": self.id,
            "product_name": self.product_name,
            "product_type": self.product_type,
            "brand": self.brand,
            "sku": self.sku,
            "quantity": self.quantity,
            "price": self.price,
            "reorder_level": self.reorder_level,
            "low_stock": self.is_low_stock(),
            "description": self.description,
            "lens_type": self.lens_type,
            "frame_material": self.frame_material,
            "updated_at": self.updated_at.isoformat() if self.updated_at else None,
        }