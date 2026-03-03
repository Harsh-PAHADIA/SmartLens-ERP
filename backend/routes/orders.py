from flask import Blueprint, request, jsonify
from models import db, Order, Inventory
from datetime import datetime

orders_bp = Blueprint("orders", __name__)

VALID_STATUSES = ["pending", "polishing", "fitting", "quality_check", "completed", "cancelled"]


@orders_bp.route("/", methods=["GET"])
def get_orders():
    status = request.args.get("status")
    query = Order.query
    if status:
        query = query.filter_by(status=status)
    orders = query.order_by(Order.created_at.desc()).all()
    return jsonify([o.to_dict() for o in orders])


@orders_bp.route("/<int:order_id>", methods=["GET"])
def get_order(order_id):
    order = Order.query.get_or_404(order_id)
    return jsonify(order.to_dict())


@orders_bp.route("/", methods=["POST"])
def create_order():
    data = request.json
    frame_id = data.get("frame_id")
    lens_id = data.get("lens_id")

    total = 0.0
    frame = Inventory.query.get(frame_id) if frame_id else None
    lens = Inventory.query.get(lens_id) if lens_id else None
    if frame:
        total += frame.price * data.get("frame_quantity", 1)
    if lens:
        total += lens.price * data.get("lens_quantity", 1)

    order = Order(
        customer_id=data["customer_id"],
        frame_id=frame_id,
        lens_id=lens_id,
        frame_quantity=data.get("frame_quantity", 1),
        lens_quantity=data.get("lens_quantity", 1),
        notes=data.get("notes", ""),
        total_amount=round(total, 2),
        status="pending",
    )
    db.session.add(order)
    db.session.commit()
    return jsonify(order.to_dict()), 201


@orders_bp.route("/<int:order_id>/status", methods=["PATCH"])
def update_order_status(order_id):
    order = Order.query.get_or_404(order_id)
    data = request.json
    new_status = data.get("status")
    if new_status not in VALID_STATUSES:
        return jsonify({"error": f"Invalid status. Choose from: {VALID_STATUSES}"}), 400
    order.status = new_status
    order.updated_at = datetime.utcnow()
    db.session.commit()
    return jsonify(order.to_dict())


@orders_bp.route("/<int:order_id>", methods=["DELETE"])
def delete_order(order_id):
    order = Order.query.get_or_404(order_id)
    db.session.delete(order)
    db.session.commit()
    return jsonify({"message": "Order deleted"})
