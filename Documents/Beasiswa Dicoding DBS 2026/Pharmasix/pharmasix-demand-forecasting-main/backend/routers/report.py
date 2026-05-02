from fastapi import APIRouter
import pandas as pd
import os

router = APIRouter()

BASE_DIR = os.path.dirname(os.path.abspath(__file__))
DATA_PATH = os.path.join(BASE_DIR, "../../data/data_cleaned.csv")

@router.get("/summary")
def get_summary():
    try:
        df = pd.read_csv(DATA_PATH)
        summary = df.groupby("category")["units_sold"].sum().reset_index()
        return summary.to_dict(orient="records")
    except Exception as e:
        return {"error": str(e)}

@router.get("/monthly")
def get_monthly(year: int = 2024):
    try:
        df = pd.read_csv(DATA_PATH)
        df_year = df[df["year"] == year]
        monthly = df_year.groupby("month")["units_sold"].sum().reset_index()
        return monthly.to_dict(orient="records")
    except Exception as e:
        return {"error": str(e)}

@router.get("/top-medicines")
def get_top_medicines(limit: int = 10):
    try:
        df = pd.read_csv(DATA_PATH)
        top = df.groupby("medicine")["units_sold"].sum().nlargest(limit).reset_index()
        return top.to_dict(orient="records")
    except Exception as e:
        return {"error": str(e)}