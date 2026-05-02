from sqlalchemy import Column, Integer, String, Float
from database import Base

class Stock(Base):
    __tablename__ = "stocks"

    id         = Column(Integer, primary_key=True, index=True)
    medicine   = Column(String(100))
    category   = Column(String(50))
    stock_level= Column(Integer)
    unit_price = Column(Float)
    expiry_days= Column(Integer)
    status     = Column(String(20))  # aman / rendah / kritis

class Prediction(Base):
    __tablename__ = "predictions"

    id             = Column(Integer, primary_key=True, index=True)
    medicine       = Column(String(100))
    period_days    = Column(Integer)
    predicted_units= Column(Integer)
    model_used     = Column(String(50))
    accuracy       = Column(Float)
    created_at     = Column(String(30))