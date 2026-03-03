from flask_sqlalchemy import SQLAlchemy

db = SQLAlchemy()

from .customer import Customer
from .inventory import Inventory
from .sales import Sale
from .order import Order
from .invoice import Invoice