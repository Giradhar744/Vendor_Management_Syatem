import { useState } from "react";
import type { VendorCategory, VendorCreatePayload } from "../types/Vendor";

const CATEGORIES: VendorCategory[] = ["Staffing Agency", "Freelance Platform", "Consultant"];

interface Props {
  onSuccess: () => void;
}

interface FormErrors {
  name?: string;
  category?: string;
  contact_email?: string;
}

function validateEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

export default function VendorForm({ onSuccess }: Props) {
  const [form, setForm] = useState<VendorCreatePayload>({
    name: "",
    category: "Staffing Agency",
    contact_email: "",
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [apiError, setApiError] = useState("");
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  function validate(): boolean {
    const errs: FormErrors = {};
    if (!form.name.trim() || form.name.trim().length < 2)
      errs.name = "Name must be at least 2 characters.";
    if (!form.category) errs.category = "Please select a category.";
    if (!form.contact_email.trim()) errs.contact_email = "Email is required.";
    else if (!validateEmail(form.contact_email)) errs.contact_email = "Enter a valid email address.";
    setErrors(errs);
    return Object.keys(errs).length === 0;
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setApiError("");
    if (!validate()) return;
    setLoading(true);
    try {
      const { api } = await import("../services/api");
      await api.createVendor(form);
      setSuccess(true);
      setForm({ name: "", category: "Staffing Agency", contact_email: "" });
      setErrors({});
      setTimeout(() => setSuccess(false), 3000);
      onSuccess();
    } catch (err: unknown) {
      setApiError(err instanceof Error ? err.message : "Failed to register vendor.");
    } finally {
      setLoading(false);
    }
  }

  function field(key: keyof VendorCreatePayload, value: string) {
    setForm((p) => ({ ...p, [key]: value }));
    setErrors((p) => ({ ...p, [key]: undefined }));
  }

  return (
    <form className="vendor-form" onSubmit={handleSubmit} noValidate>
      <h2 className="form-title">Register Vendor</h2>

      {apiError && <div className="banner banner--error">{apiError}</div>}
      {success && <div className="banner banner--success">Vendor registered successfully.</div>}

      <div className="field-group">
        <label htmlFor="vname">Vendor Name</label>
        <input
          id="vname"
          type="text"
          placeholder="e.g. TalentBridge Inc."
          value={form.name}
          onChange={(e) => field("name", e.target.value)}
          className={errors.name ? "input-error" : ""}
        />
        {errors.name && <span className="error-msg">{errors.name}</span>}
      </div>

      <div className="field-group">
        <label htmlFor="vcategory">Category</label>
        <select
          id="vcategory"
          value={form.category}
          onChange={(e) => field("category", e.target.value as VendorCategory)}
          className={errors.category ? "input-error" : ""}
        >
          {CATEGORIES.map((c) => (
            <option key={c} value={c}>{c}</option>
          ))}
        </select>
        {errors.category && <span className="error-msg">{errors.category}</span>}
      </div>

      <div className="field-group">
        <label htmlFor="vemail">Contact Email</label>
        <input
          id="vemail"
          type="email"
          placeholder="contact@vendor.com"
          value={form.contact_email}
          onChange={(e) => field("contact_email", e.target.value)}
          className={errors.contact_email ? "input-error" : ""}
        />
        {errors.contact_email && <span className="error-msg">{errors.contact_email}</span>}
      </div>

      <button type="submit" className="btn btn--primary" disabled={loading}>
        {loading ? "Registering…" : "Register Vendor"}
      </button>
    </form>
  );
}