from . import db
from datetime import datetime

ORDER_STATUSES = ["pending", "polishing", "fitting", "quality_check", "completed", "cancelled"]


class Order(db.Model):
    __tablename__ = "orders"

    id = db.Column(db.Integer, primary_key=True)
    customer_id = db.Column(db.Integer, db.ForeignKey("customers.id"), nullable=False)
    status = db.Column(db.String(30), default="pending")  # pending/polishing/fitting/quality_check/completed/cancelled
    frame_id = db.Column(db.Integer, db.ForeignKey("inventory.id"), nullable=True)
    lens_id = db.Column(db.Integer, db.ForeignKey("inventory.id"), nullable=True)
    lens_quantity = db.Column(db.Integer, default=1)
    frame_quantity = db.Column(db.Integer, default=1)
    notes = db.Column(db.Text)
    total_amount = db.Column(db.Float, default=0.0)
    created_at = db.Column(db.DateTime, default=datetime.utcnow)
    updated_at = db.Column(db.DateTime, default=datetime.utcnow, onupdate=datetime.utcnow)

    frame = db.relationship("Inventory", foreign_keys=[frame_id], lazy=True)
    lens = db.relationship("Inventory", foreign_keys=[lens_id], lazy=True)
    invoice = db.relationship("Invoice", backref="order", uselist=False, lazy=True)

    def to_dict(self):
        return {
            "id": self.id,
            "customer_id": self.customer_id,
            "customer_name": self.customer.name if self.customer else None,
            "status": self.status,
            "frame": self.frame.to_dict() if self.frame else None,
            "lens": self.lens.to_dict() if self.lens else None,
            "lens_quantity": self.lens_quantity,
            "frame_quantity": self.frame_quantity,
            "notes": self.notes,
            "total_amount": self.total_amount,
            "created_at": self.created_at.isoformat() if self.created_at else None,
            "updated_at": self.updated_at.isoformat() if self.updated_at else None,
        }
