from flask import Blueprint, request, jsonify
from models import db, Inventory

inventory_bp = Blueprint("inventory", __name__)


@inventory_bp.route("/", methods=["GET"])
def get_inventory():
    product_type = request.args.get("type")
    query = Inventory.query
    if product_type:
        query = query.filter_by(product_type=product_type)
    items = query.all()
    return jsonify([i.to_dict() for i in items])


@inventory_bp.route("/low-stock", methods=["GET"])
def low_stock_alerts():
    items = [i.to_dict() for i in Inventory.query.all() if i.is_low_stock()]
    return jsonify({"low_stock_items": items, "count": len(items)})


@inventory_bp.route("/<int:item_id>", methods=["GET"])
def get_item(item_id):
    item = Inventory.query.get_or_404(item_id)
    return jsonify(item.to_dict())


@inventory_bp.route("/", methods=["POST"])
def add_item():
    data = request.json
    item = Inventory(
        product_name=data["product_name"],
        product_type=data.get("product_type", "lens"),
        brand=data.get("brand", ""),
        sku=data.get("sku", ""),
        quantity=data.get("quantity", 0),
        price=data.get("price", 0.0),
        reorder_level=data.get("reorder_level", 5),
        description=data.get("description", ""),
        lens_type=data.get("lens_type", ""),
        frame_material=data.get("frame_material", ""),
    )
    db.session.add(item)
    db.session.commit()
    return jsonify(item.to_dict()), 201


@inventory_bp.route("/<int:item_id>", methods=["PUT"])
def update_item(item_id):
    item = Inventory.query.get_or_404(item_id)
    data = request.json
    item.product_name = data.get("product_name", item.product_name)
    item.product_type = data.get("product_type", item.product_type)
    item.brand = data.get("brand", item.brand)
    item.sku = data.get("sku", item.sku)
    item.quantity = data.get("quantity", item.quantity)
    item.price = data.get("price", item.price)
    item.reorder_level = data.get("reorder_level", item.reorder_level)
    item.description = data.get("description", item.description)
    item.lens_type = data.get("lens_type", item.lens_type)
    item.frame_material = data.get("frame_material", item.frame_material)
    db.session.commit()
    return jsonify(item.to_dict())


@inventory_bp.route("/<int:item_id>", methods=["DELETE"])
def delete_item(item_id):
    item = Inventory.query.get_or_404(item_id)
    db.session.delete(item)
    db.session.commit()
    return jsonify({"message": "Item deleted successfully"})