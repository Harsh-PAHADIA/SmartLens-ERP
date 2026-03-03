from flask import Blueprint, request, jsonify
from models import db, Customer

customers_bp = Blueprint("customers", __name__)


@customers_bp.route("/", methods=["GET"])
def get_customers():
    customers = Customer.query.all()
    return jsonify([c.to_dict() for c in customers])


@customers_bp.route("/<int:customer_id>", methods=["GET"])
def get_customer(customer_id):
    customer = Customer.query.get_or_404(customer_id)
    return jsonify(customer.to_dict())


@customers_bp.route("/", methods=["POST"])
def add_customer():
    data = request.json
    rx = data.get("prescription", {})
    right = rx.get("right_eye", {})
    left = rx.get("left_eye", {})

    customer = Customer(
        name=data["name"],
        email=data["email"],
        phone=data.get("phone", ""),
        dob=data.get("dob", ""),
        address=data.get("address", ""),
        right_eye_sphere=right.get("sphere", 0.0),
        right_eye_cylinder=right.get("cylinder", 0.0),
        right_eye_axis=right.get("axis", 0),
        left_eye_sphere=left.get("sphere", 0.0),
        left_eye_cylinder=left.get("cylinder", 0.0),
        left_eye_axis=left.get("axis", 0),
        pd=rx.get("pd", 63.0),
        usage_pattern=data.get("usage_pattern", "general"),
        budget=data.get("budget", 0.0),
    )
    db.session.add(customer)
    db.session.commit()
    return jsonify(customer.to_dict()), 201


@customers_bp.route("/<int:customer_id>", methods=["PUT"])
def update_customer(customer_id):
    customer = Customer.query.get_or_404(customer_id)
    data = request.json
    rx = data.get("prescription", {})
    right = rx.get("right_eye", {})
    left = rx.get("left_eye", {})

    customer.name = data.get("name", customer.name)
    customer.email = data.get("email", customer.email)
    customer.phone = data.get("phone", customer.phone)
    customer.dob = data.get("dob", customer.dob)
    customer.address = data.get("address", customer.address)
    if rx:
        customer.right_eye_sphere = right.get("sphere", customer.right_eye_sphere)
        customer.right_eye_cylinder = right.get("cylinder", customer.right_eye_cylinder)
        customer.right_eye_axis = right.get("axis", customer.right_eye_axis)
        customer.left_eye_sphere = left.get("sphere", customer.left_eye_sphere)
        customer.left_eye_cylinder = left.get("cylinder", customer.left_eye_cylinder)
        customer.left_eye_axis = left.get("axis", customer.left_eye_axis)
        customer.pd = rx.get("pd", customer.pd)
    customer.usage_pattern = data.get("usage_pattern", customer.usage_pattern)
    customer.budget = data.get("budget", customer.budget)
    db.session.commit()
    return jsonify(customer.to_dict())


@customers_bp.route("/<int:customer_id>", methods=["DELETE"])
def delete_customer(customer_id):
    customer = Customer.query.get_or_404(customer_id)
    db.session.delete(customer)
    db.session.commit()
    return jsonify({"message": "Customer deleted successfully"})