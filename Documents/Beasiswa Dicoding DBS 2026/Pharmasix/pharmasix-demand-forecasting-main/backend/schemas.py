from pydantic import BaseModel
from typing import Optional

class StockBase(BaseModel):
    medicine   : str
    category   : str
    stock_level: int
    unit_price : float
    expiry_days: int
    status     : str

class StockCreate(StockBase):
    pass

class StockOut(StockBase):
    id: int
    class Config:
        from_attributes = True

class PredictionOut(BaseModel):
    medicine      : str
    days          : int
    prediction    : int
    min           : int
    max           : int
    reorder_point : int
    accuracy      : float
    model         : str