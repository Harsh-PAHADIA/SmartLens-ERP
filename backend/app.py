from flask import Flask
from flask_cors import CORS
from models import db
from routes.sales import sales_bp
from routes.inventory import inventory_bp
from routes.customers import customers_bp
from routes.orders import orders_bp
from routes.invoices import invoices_bp
from routes.recommendations import recommendations_bp
from routes.dashboard import dashboard_bp
import os

app = Flask(__name__)
CORS(app)

BASE_DIR = os.path.abspath(os.path.dirname(__file__))
app.config["SQLALCHEMY_DATABASE_URI"] = os.environ.get(
    "DATABASE_URL", f"sqlite:///{os.path.join(BASE_DIR, 'erp.db')}"
)
app.config["SQLALCHEMY_TRACK_MODIFICATIONS"] = False

db.init_app(app)

with app.app_context():
    db.create_all()
    # Seed demo data on first run
    from database.seed import seed_data
    seed_data(app)

app.register_blueprint(sales_bp, url_prefix="/api/sales")
app.register_blueprint(inventory_bp, url_prefix="/api/inventory")
app.register_blueprint(customers_bp, url_prefix="/api/customers")
app.register_blueprint(orders_bp, url_prefix="/api/orders")
app.register_blueprint(invoices_bp, url_prefix="/api/invoices")
app.register_blueprint(recommendations_bp, url_prefix="/api/recommendations")
app.register_blueprint(dashboard_bp, url_prefix="/api/dashboard")


@app.route("/")
def home():
    return {
        "message": "SmartLens ERP API is running",
        "version": "1.0.0",
        "endpoints": [
            "/api/customers", "/api/inventory", "/api/sales",
            "/api/orders", "/api/invoices", "/api/recommendations",
            "/api/dashboard/stats",
        ],
    }


@app.errorhandler(404)
def not_found(e):
    return {"error": "Resource not found"}, 404


@app.errorhandler(400)
def bad_request(e):
    return {"error": "Bad request"}, 400


if __name__ == "__main__":
    app.run(debug=True, host="0.0.0.0", port=5000)