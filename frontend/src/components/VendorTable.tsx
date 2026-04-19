import { useState } from "react";
import type { Vendor, VendorCategory, VendorStatus } from "../types/Vendor";
import { api } from "../services/api";

const CATEGORIES: VendorCategory[] = ["Staffing Agency", "Freelance Platform", "Consultant"];
const STATUSES: VendorStatus[] = ["Pending Approval", "Approved"];

interface Props {
  vendors: Vendor[];
  loading: boolean;
  onRefresh: () => void;
}

export default function VendorTable({ vendors, loading, onRefresh }: Props) {
  const [categoryFilter, setCategoryFilter] = useState<VendorCategory | "">("");
  const [statusFilter, setStatusFilter] = useState<VendorStatus | "">("");
  const [actionId, setActionId] = useState<string | null>(null);

  const filtered = vendors.filter((v) => {
    if (categoryFilter && v.category !== categoryFilter) return false;
    if (statusFilter && v.status !== statusFilter) return false;
    return true;
  });

  async function handleApprove(id: string) {
    setActionId(id);
    try { await api.approveVendor(id); onRefresh(); }
    catch (e) { alert(e instanceof Error ? e.message : "Error"); }
    finally { setActionId(null); }
  }

  async function handleDelete(id: string, name: string) {
    if (!confirm(`Remove "${name}"?`)) return;
    setActionId(id);
    try { await api.deleteVendor(id); onRefresh(); }
    catch (e) { alert(e instanceof Error ? e.message : "Error"); }
    finally { setActionId(null); }
  }

  return (
    <section className="vendor-table-section">
      <div className="table-header">
        <h2 className="form-title">
          Registered Vendors
          <span className="badge">{filtered.length}</span>
        </h2>
        <div className="filters">
          <select
            value={categoryFilter}
            onChange={(e) => setCategoryFilter(e.target.value as VendorCategory | "")}
          >
            <option value="">All Categories</option>
            {CATEGORIES.map((c) => <option key={c} value={c}>{c}</option>)}
          </select>
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value as VendorStatus | "")}
          >
            <option value="">All Statuses</option>
            {STATUSES.map((s) => <option key={s} value={s}>{s}</option>)}
          </select>
        </div>
      </div>

      {loading ? (
        <div className="state-msg">Loading vendors…</div>
      ) : filtered.length === 0 ? (
        <div className="state-msg">No vendors found. Register one above.</div>
      ) : (
        <div className="table-scroll">
          <table>
            <thead>
              <tr>
                <th>Name</th>
                <th>Category</th>
                <th>Email</th>
                <th>Status</th>
                <th>Registered</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((v) => (
                <tr key={v.id} className={actionId === v.id ? "row--busy" : ""}>
                  <td className="td-name">{v.name}</td>
                  <td><span className="chip chip--cat">{v.category}</span></td>
                  <td className="td-email">{v.contact_email}</td>
                  <td>
                    <span className={`chip ${v.status === "Approved" ? "chip--approved" : "chip--pending"}`}>
                      {v.status}
                    </span>
                  </td>
                  <td className="td-date">{v.created_at}</td>
                  <td className="td-actions">
                    {v.status !== "Approved" && (
                      <button
                        className="btn btn--approve"
                        disabled={actionId === v.id}
                        onClick={() => handleApprove(v.id)}
                      >
                        Approve
                      </button>
                    )}
                    <button
                      className="btn btn--danger"
                      disabled={actionId === v.id}
                      onClick={() => handleDelete(v.id, v.name)}
                    >
                      Remove
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </section>
  );
}