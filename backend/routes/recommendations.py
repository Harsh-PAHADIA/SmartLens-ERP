from flask import Blueprint, request, jsonify
from models import Customer
from services.recommendation import get_recommendation

recommendations_bp = Blueprint("recommendations", __name__)


@recommendations_bp.route("/<int:customer_id>", methods=["GET"])
def recommend_for_customer(customer_id):
    customer = Customer.query.get_or_404(customer_id)
    result = get_recommendation(customer)
    return jsonify(result)


@recommendations_bp.route("/manual", methods=["POST"])
def recommend_manual():
    data = request.json
    class FakeCustomer:
        pass
    c = FakeCustomer()
    c.dob = data.get("dob", "")
    c.usage_pattern = data.get("usage_pattern", "general")
    c.budget = data.get("budget", 0.0)
    c.right_eye_sphere = data.get("right_eye_sphere", 0.0)
    c.left_eye_sphere = data.get("left_eye_sphere", 0.0)
    result = get_recommendation(c)
    return jsonify(result)
