export type VendorCategory = "Staffing Agency" | "Freelance Platform" | "Consultant";
export type VendorStatus = "Pending Approval" | "Approved";

export interface Vendor {
  id: string;
  name: string;
  category: VendorCategory;
  contact_email: string;
  status: VendorStatus;
  created_at: string;
}

export interface VendorCreatePayload {
  name: string;
  category: VendorCategory;
  contact_email: string;
}