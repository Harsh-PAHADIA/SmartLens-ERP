from flask import Blueprint, request, jsonify
from models import db, Invoice, Order
from datetime import datetime

invoices_bp = Blueprint("invoices", __name__)


@invoices_bp.route("/", methods=["GET"])
def get_invoices():
    invoices = Invoice.query.order_by(Invoice.issued_at.desc()).all()
    return jsonify([i.to_dict() for i in invoices])


@invoices_bp.route("/<int:invoice_id>", methods=["GET"])
def get_invoice(invoice_id):
    invoice = Invoice.query.get_or_404(invoice_id)
    return jsonify(invoice.to_dict())


@invoices_bp.route("/", methods=["POST"])
def create_invoice():
    data = request.json
    order = Order.query.get_or_404(data["order_id"])
    amount = order.total_amount
    tax_rate = data.get("tax_rate", 0.05)  # 5% default GST
    discount = data.get("discount", 0.0)
    tax = round(amount * tax_rate, 2)
    total = round(amount + tax - discount, 2)

    invoice = Invoice(
        order_id=data["order_id"],
        customer_id=order.customer_id,
        amount=amount,
        tax=tax,
        discount=discount,
        total=total,
        paid=data.get("paid", False),
        payment_method=data.get("payment_method", "cash"),
    )
    db.session.add(invoice)
    db.session.commit()
    return jsonify(invoice.to_dict()), 201


@invoices_bp.route("/<int:invoice_id>/pay", methods=["PATCH"])
def mark_paid(invoice_id):
    invoice = Invoice.query.get_or_404(invoice_id)
    invoice.paid = True
    invoice.paid_at = datetime.utcnow()
    invoice.payment_method = request.json.get("payment_method", invoice.payment_method)
    db.session.commit()
    return jsonify(invoice.to_dict())
