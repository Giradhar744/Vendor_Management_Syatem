from pydantic import BaseModel, EmailStr, field_validator
from enum import Enum

# ── Enums ────────────────────────────────────────────────────────────────────
class VendorCategory(str, Enum):
    staffing_agency = "Staffing Agency"
    freelance_platform = "Freelance Platform"
    consultant = "Consultant"

class VendorStatus(str, Enum):
    pending = "Pending Approval"
    approved = "Approved"

# ── Schemas ──────────────────────────────────────────────────────────────────

class VendorCreate(BaseModel):
    name: str
    category: VendorCategory
    contact_email: EmailStr

    @field_validator("name")
    @classmethod
    def name_must_not_be_blank(cls, v: str) -> str:
        v = v.strip()
        if not v:
            raise ValueError("Name must not be empty")
        if len(v) < 2:
            raise ValueError("Name must be at least 2 characters")
        return v

class VendorOut(BaseModel):
    id: str
    name: str
    category: VendorCategory
    contact_email: str
    status: VendorStatus
    created_at: str

class VendorStatusUpdate(BaseModel):
    status: VendorStatus