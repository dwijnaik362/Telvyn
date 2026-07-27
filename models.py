from sqlalchemy import Column, String, Float, Integer, ForeignKey, Text
from sqlalchemy.orm import relationship
from database import Base

class ProductDB(Base):
    __tablename__ = "products"

    id = Column(String, primary_key=True, index=True)
    name = Column(String, nullable=False)
    category = Column(String, nullable=False)
    price = Column(Float, nullable=False)
    rating = Column(Float, default=5.0)
    desc = Column(String, nullable=False)
    details = Column(Text, nullable=False)
    image = Column(String, nullable=False)
    specs_json = Column(Text, nullable=False) # JSON encoded specs string

    reviews = relationship("ReviewDB", back_populates="product", cascade="all, delete-orphan")

class ReviewDB(Base):
    __tablename__ = "reviews"

    id = Column(Integer, primary_key=True, index=True, autoincrement=True)
    product_id = Column(String, ForeignKey("products.id"), nullable=False)
    name = Column(String, nullable=False)
    rating = Column(Integer, nullable=False)
    comment = Column(Text, nullable=False)
    date = Column(String, nullable=False)

    product = relationship("ProductDB", back_populates="reviews")

class OrderDB(Base):
    __tablename__ = "orders"

    id = Column(String, primary_key=True, index=True)
    client_name = Column(String, nullable=False)
    client_email = Column(String, nullable=False)
    address = Column(String, nullable=False)
    city = Column(String, nullable=False)
    postal_code = Column(String, nullable=False)
    country = Column(String, nullable=False)
    items_json = Column(Text, nullable=False) # JSON list of ordered items
    total_price = Column(Float, nullable=False)
    date = Column(String, nullable=False)
