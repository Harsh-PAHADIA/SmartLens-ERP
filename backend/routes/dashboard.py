from flask import Blueprint, jsonify
from models import Customer, Inventory, Order, Invoice, Sale
from sqlalchemy import func
from models import db

dashboard_bp = Blueprint("dashboard", __name__)


@dashboard_bp.route("/stats", methods=["GET"])
def get_stats():
    total_customers = Customer.query.count()
    total_inventory_items = Inventory.query.count()
    low_stock_count = sum(1 for i in Inventory.query.all() if i.is_low_stock())
    total_orders = Order.query.count()
    pending_orders = Order.query.filter_by(status="pending").count()
    completed_orders = Order.query.filter_by(status="completed").count()
    total_revenue = db.session.query(func.sum(Invoice.total)).filter_by(paid=True).scalar() or 0
    unpaid_invoices = Invoice.query.filter_by(paid=False).count()

    orders_by_status = {}
    for status in ["pending", "polishing", "fitting", "quality_check", "completed", "cancelled"]:
        orders_by_status[status] = Order.query.filter_by(status=status).count()

    return jsonify({
        "customers": total_customers,
        "inventory_items": total_inventory_items,
        "low_stock_alerts": low_stock_count,
        "total_orders": total_orders,
        "pending_orders": pending_orders,
        "completed_orders": completed_orders,
        "total_revenue": round(float(total_revenue), 2),
        "unpaid_invoices": unpaid_invoices,
        "orders_by_status": orders_by_status,
    })


@dashboard_bp.route("/recent-orders", methods=["GET"])
def recent_orders():
    orders = Order.query.order_by(Order.created_at.desc()).limit(10).all()
    return jsonify([o.to_dict() for o in orders])


@dashboard_bp.route("/sales-trend", methods=["GET"])
def sales_trend():
    sales = Sale.query.order_by(Sale.sale_date.desc()).limit(30).all()
    trend = {}
    for s in sales:
        day = s.sale_date.strftime("%Y-%m-%d")
        trend[day] = trend.get(day, 0) + s.total
    return jsonify({"trend": [{"date": k, "revenue": round(v, 2)} for k, v in sorted(trend.items())]})
