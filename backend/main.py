from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel

app = FastAPI(title="Real Estate Financial Planner API")

# Setup CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # In production, specify the actual frontend URL
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

class EMICalculation(BaseModel):
    principal: float
    interest_rate: float
    tenure: int

class RentalROI(BaseModel):
    property_value: float
    property_type: str  # private, commercial, leasing

class RiskScore(BaseModel):
    location_rating: int
    demand_rating: int

@app.get("/")
async def root():
    return {"message": "Real Estate Financial Planner API is running"}

@app.post("/calculate-emi")
async def calculate_emi(data: EMICalculation):
    r = data.interest_rate / (12 * 100)
    n = data.tenure * 12
    emi = (data.principal * r * (1 + r)**n) / ((1 + r)**n - 1)
    total_payment = emi * n
    total_interest = total_payment - data.principal
    
    return {
        "emi": round(emi, 2),
        "total_payment": round(total_payment, 2),
        "total_interest": round(total_interest, 2)
    }

@app.post("/calculate-rental-roi")
async def calculate_rental_roi(data: RentalROI):
    yields = {"private": 3, "commercial": 7, "leasing": 9}
    base_yield = yields.get(data.property_type, 3)
    annual_rent = (data.property_value * base_yield) / 100
    monthly_rent = annual_rent / 12
    
    return {
        "annual_rent": round(annual_rent, 2),
        "monthly_rent": round(monthly_rent, 2),
        "roi_percentage": base_yield
    }

@app.post("/calculate-risk")
async def calculate_risk(data: RiskScore):
    total = (data.location_rating + data.demand_rating) / 2
    if total >= 8:
        level = "Low"
    elif total >= 5:
        level = "Medium"
    else:
        level = "High"
        
    return {
        "risk_score": total,
        "risk_level": level
    }

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)
