from . import db
from datetime import datetime


class Customer(db.Model):
    __tablename__ = "customers"

    id = db.Column(db.Integer, primary_key=True)
    name = db.Column(db.String(100), nullable=False)
    email = db.Column(db.String(100), unique=True, nullable=False)
    phone = db.Column(db.String(20))
    dob = db.Column(db.String(20))
    address = db.Column(db.Text)
    created_at = db.Column(db.DateTime, default=datetime.utcnow)

    # Prescription details
    right_eye_sphere = db.Column(db.Float, default=0.0)
    right_eye_cylinder = db.Column(db.Float, default=0.0)
    right_eye_axis = db.Column(db.Integer, default=0)
    left_eye_sphere = db.Column(db.Float, default=0.0)
    left_eye_cylinder = db.Column(db.Float, default=0.0)
    left_eye_axis = db.Column(db.Integer, default=0)
    pd = db.Column(db.Float, default=63.0)  # Pupillary Distance
    usage_pattern = db.Column(db.String(50), default="general")  # reading/driving/general/computer
    budget = db.Column(db.Float, default=0.0)

    orders = db.relationship("Order", backref="customer", lazy=True)
    sales = db.relationship("Sale", backref="customer", lazy=True)

    def to_dict(self):
        return {
            "id": self.id,
            "name": self.name,
            "email": self.email,
            "phone": self.phone,
            "dob": self.dob,
            "address": self.address,
            "prescription": {
                "right_eye": {
                    "sphere": self.right_eye_sphere,
                    "cylinder": self.right_eye_cylinder,
                    "axis": self.right_eye_axis,
                },
                "left_eye": {
                    "sphere": self.left_eye_sphere,
                    "cylinder": self.left_eye_cylinder,
                    "axis": self.left_eye_axis,
                },
                "pd": self.pd,
            },
            "usage_pattern": self.usage_pattern,
            "budget": self.budget,
            "created_at": self.created_at.isoformat() if self.created_at else None,
        }