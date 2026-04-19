import type { Vendor, VendorCategory, VendorCreatePayload, VendorStatus } from "../types/Vendor";

const BASE = "http://localhost:8000";

async function request<T>(path: string, init?: RequestInit): Promise<T> {
  const res = await fetch(`${BASE}${path}`, {
    headers: { "Content-Type": "application/json" },
    ...init,
  });
  if (!res.ok) {
    const err = await res.json().catch(() => ({ detail: "Unknown error" }));
    throw new Error(err.detail ?? "Request failed");
  }
  if (res.status === 204) return undefined as T;
  return res.json();
}

export const api = {
  getVendors: (category?: VendorCategory, status?: VendorStatus) => {
    const params = new URLSearchParams();
    if (category) params.set("category", category);
    if (status) params.set("status", status);
    const qs = params.toString();
    return request<Vendor[]>(`/vendors${qs ? `?${qs}` : ""}`);
  },

  createVendor: (payload: VendorCreatePayload) =>
    request<Vendor>("/vendors", { method: "POST", body: JSON.stringify(payload) }),

  approveVendor: (id: string) =>
    request<Vendor>(`/vendors/${id}/status`, {
      method: "PATCH",
      body: JSON.stringify({ status: "Approved" }),
    }),

  deleteVendor: (id: string) =>
    request<void>(`/vendors/${id}`, { method: "DELETE" }),
};