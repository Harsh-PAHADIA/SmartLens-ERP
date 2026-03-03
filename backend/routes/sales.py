from flask import Blueprint, request, jsonify
from models import db, Sale, Inventory, Customer

sales_bp = Blueprint("sales", __name__)


@sales_bp.route("/", methods=["GET"])
def get_sales():
    sales = Sale.query.order_by(Sale.sale_date.desc()).all()
    return jsonify([s.to_dict() for s in sales])


@sales_bp.route("/summary", methods=["GET"])
def sales_summary():
    sales = Sale.query.all()
    total_revenue = sum(s.total for s in sales)
    return jsonify({
        "total_sales": len(sales),
        "total_revenue": round(total_revenue, 2),
        "avg_sale": round(total_revenue / len(sales), 2) if sales else 0,
    })


@sales_bp.route("/", methods=["POST"])
def create_sale():
    data = request.json
    product = Inventory.query.get_or_404(data["product_id"])
    qty = data.get("quantity", 1)
    sale = Sale(
        customer_id=data["customer_id"],
        product_id=data["product_id"],
        quantity=qty,
        unit_price=product.price,
        total=round(product.price * qty, 2),
    )
    # Deduct from inventory
    if product.quantity >= qty:
        product.quantity -= qty
    db.session.add(sale)
    db.session.commit()
    return jsonify(sale.to_dict()), 201