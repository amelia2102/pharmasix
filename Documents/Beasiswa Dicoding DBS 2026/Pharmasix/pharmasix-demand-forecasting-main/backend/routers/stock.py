from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from database import get_db
import models
import schemas

router = APIRouter()

@router.get("/", response_model=list[schemas.StockOut])
def get_all_stock(db: Session = Depends(get_db)):
    return db.query(models.Stock).all()

@router.post("/", response_model=schemas.StockOut)
def add_stock(stock: schemas.StockCreate, db: Session = Depends(get_db)):
    # Tentukan status otomatis
    if stock.stock_level < 300:
        stock.status = "kritis"
    elif stock.stock_level < 500:
        stock.status = "rendah"
    else:
        stock.status = "aman"

    new_stock = models.Stock(**stock.dict())
    db.add(new_stock)
    db.commit()
    db.refresh(new_stock)
    return new_stock

@router.put("/{id}", response_model=schemas.StockOut)
def update_stock(id: int, stock: schemas.StockCreate, db: Session = Depends(get_db)):
    item = db.query(models.Stock).filter(models.Stock.id == id).first()
    if not item:
        raise HTTPException(status_code=404, detail="Stock tidak ditemukan")
    for key, value in stock.dict().items():
        setattr(item, key, value)
    db.commit()
    db.refresh(item)
    return item

@router.delete("/{id}")
def delete_stock(id: int, db: Session = Depends(get_db)):
    item = db.query(models.Stock).filter(models.Stock.id == id).first()
    if not item:
        raise HTTPException(status_code=404, detail="Stock tidak ditemukan")
    db.delete(item)
    db.commit()
    return {"message": f"{item.medicine} berhasil dihapus"}