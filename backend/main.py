from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from typing import List, Optional
from schemas import VendorCategory, VendorCreate,VendorOut, VendorStatus,VendorStatusUpdate

import uuid
from datetime import datetime

app = FastAPI(title="Vendor Management System", version="1.0.0")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173", "http://127.0.0.1:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)



# ── In-memory store ──────────────────────────────────────────────────────────

vendors_db: List[dict] = []

# ── Routes ───────────────────────────────────────────────────────────────────

@app.get("/")
def root():
    return {"message": "Vendor Management System API is running"}

@app.post("/vendors", response_model=VendorOut, status_code=201)
def register_vendor(vendor: VendorCreate):
    # Duplicate email check
    for v in vendors_db:
        if v["contact_email"].lower() == vendor.contact_email.lower():
            raise HTTPException(
                status_code=409,
                detail=f"A vendor with email '{vendor.contact_email}' already exists."
            )

    new_vendor = {
        "id": str(uuid.uuid4()),
        "name": vendor.name.strip(),
        "category": vendor.category,
        "contact_email": vendor.contact_email,
        "status": VendorStatus.pending,
        "created_at": datetime.utcnow().strftime("%Y-%m-%d %H:%M UTC"),
    }
    vendors_db.append(new_vendor)
    return new_vendor

@app.get("/vendors", response_model=List[VendorOut])
def list_vendors(category: Optional[VendorCategory] = None, status: Optional[VendorStatus] = None):
    result = vendors_db
    if category:
        result = [v for v in result if v["category"] == category]
    if status:
        result = [v for v in result if v["status"] == status]
    return result

@app.patch("/vendors/{vendor_id}/status", response_model=VendorOut)
def update_vendor_status(vendor_id: str, body: VendorStatusUpdate):
    for v in vendors_db:
        if v["id"] == vendor_id:
            v["status"] = body.status
            return v
    raise HTTPException(status_code=404, detail="Vendor not found")

@app.delete("/vendors/{vendor_id}", status_code=204)
def delete_vendor(vendor_id: str):
    global vendors_db
    before = len(vendors_db)
    vendors_db = [v for v in vendors_db if v["id"] != vendor_id]
    if len(vendors_db) == before:
        raise HTTPException(status_code=404, detail="Vendor not found")