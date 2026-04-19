import { useCallback, useEffect, useState } from "react";
import type { Vendor } from "./types/Vendor";
import { api } from "./services/api";
import VendorForm from "./components/VendorForm";
import VendorTable from "./components/VendorTable";
import "./index.css";

export default function App() {
  const [vendors, setVendors] = useState<Vendor[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchVendors = useCallback(async () => {
    setLoading(true);
    try {
      const data = await api.getVendors();
      setVendors(data);
    } catch {
      console.error("Failed to load vendors");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { fetchVendors(); }, [fetchVendors]);

  return (
    <div className="app">
      <header className="app-header">
        <div className="header-inner">
          <div className="logo">
            <span className="logo-icon">⬡</span>
            <span className="logo-text">VendorOps</span>
          </div>
          <span className="header-sub">HR Vendor Management System</span>
        </div>
      </header>

      <main className="app-main">
        <VendorForm onSuccess={fetchVendors} />
        <VendorTable vendors ={vendors} loading={loading} onRefresh={fetchVendors} />
      </main>

      <footer className="app-footer">
        VendorOps · HR Internal Tool · {new Date().getFullYear()}
      </footer>
    </div>
  );
}