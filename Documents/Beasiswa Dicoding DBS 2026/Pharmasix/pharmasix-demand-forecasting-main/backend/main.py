from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from database import engine, Base
from routers import stock, predict, report

# Buat tabel otomatis kalau belum ada
Base.metadata.create_all(bind=engine)

app = FastAPI(
    title="PharmaSix API",
    description="Sistem Prediksi & Manajemen Stok Obat - CC26-PSU085",
    version="1.0.0"
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(stock.router,   prefix="/api/stock",   tags=["📦 Stock"])
app.include_router(predict.router, prefix="/api/predict", tags=["🤖 Prediction"])
app.include_router(report.router,  prefix="/api/report",  tags=["📊 Report"])

@app.get("/")
def root():
    return {
        "app"    : "PharmaSix API",
        "status" : "aktif ✅",
        "docs"   : "http://localhost:8000/docs",
        "version": "1.0.0"
    }