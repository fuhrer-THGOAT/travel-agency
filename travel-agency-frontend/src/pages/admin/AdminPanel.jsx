import { useState } from "react";
import { useAuth } from "../../context/AuthContext";
import AdminTravels from "./AdminTravels";
import AdminTours from "./AdminTours";
import AdminUsers from "./AdminUsers";
import { C } from "../../theme";
import { motion, AnimatePresence } from "framer-motion";
import { BriefcaseBusiness, Settings, ShieldCheck } from "lucide-react";

const TABS = [
  { id: "travels", label: "Voyages", adminOnly: false },
  { id: "tours", label: "Circuits", adminOnly: false },
  { id: "users", label: "Utilisateurs", adminOnly: true },
];

const AdminPanel = ({ toast }) => {
  const { user, isAdmin } = useAuth();
  const [activeTab, setActiveTab] = useState("travels");
  const [circuitsSlug, setCircuitsSlug] = useState("");

  const visibleTabs = TABS.filter((t) => !t.adminOnly || isAdmin);

  const handleViewCircuits = (slug) => {
    setCircuitsSlug(slug);
    setActiveTab("tours");
  };

  return (
    <div style={{ maxWidth: 1200, margin: "0 auto", padding: "40px 32px 80px" }}>
      {/* Page header */}
      <motion.div 
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        style={{ marginBottom: 40, display: "flex", alignItems: "flex-end", justifyContent: "space-between", flexWrap: "wrap", gap: 24 }}
      >
        <div>
          <div style={{ display: "flex", alignItems: "center", gap: 8, fontSize: 13, letterSpacing: "0.2em", color: C.gold, textTransform: "uppercase", marginBottom: 8, fontWeight: 700 }}>
            <Settings size={16} /> Espace Gestion
          </div>
          <h2 style={{ fontFamily: "'Playfair Display', Georgia, serif", fontSize: 40, margin: 0, color: C.ink }}>
            Panneau d'administration
          </h2>
        </div>
        
        <div className="glass-panel" style={{ display: "flex", alignItems: "center", gap: 12, padding: "12px 20px", borderRadius: 12, background: C.white, border: `1px solid ${C.sandDark}` }}>
          <div style={{ width: 40, height: 40, borderRadius: "50%", background: C.goldPale, display: "flex", alignItems: "center", justifyContent: "center", color: C.goldDark }}>
            <BriefcaseBusiness size={20} />
          </div>
          <div>
            <div style={{ fontSize: 14, fontWeight: 600, color: C.ink }}>{user?.name}</div>
            <div style={{ display: "flex", alignItems: "center", gap: 4, fontSize: 12, color: C.teal, fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.5px" }}>
              <ShieldCheck size={12} /> {user?.role?.map((r) => r.name).join(", ")}
            </div>
          </div>
        </div>
      </motion.div>

      {/* Tabs */}
      <div style={{ display: "flex", gap: 8, borderBottom: `2px solid ${C.sandDark}`, marginBottom: 32, overflowX: "auto" }}>
        {visibleTabs.map((t) => (
          <button
            key={t.id}
            onClick={() => setActiveTab(t.id)}
            style={{
              background: "none", border: "none", cursor: "pointer",
              fontFamily: "'Crimson Pro', Georgia, serif",
              fontSize: 18, fontWeight: 600,
              color: activeTab === t.id ? C.goldDark : C.inkLight,
              padding: "12px 24px", marginBottom: -2,
              position: "relative", whiteSpace: "nowrap"
            }}
          >
            {t.label}
            {activeTab === t.id && (
              <motion.div
                layoutId="adminTab"
                style={{
                  position: "absolute", bottom: 0, left: 0, right: 0,
                  height: 3, background: C.gold, borderRadius: "3px 3px 0 0"
                }}
              />
            )}
          </button>
        ))}
      </div>

      {/* Tab content */}
      <AnimatePresence mode="wait">
        <motion.div
          key={activeTab}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          transition={{ duration: 0.3 }}
        >
          {activeTab === "travels" && <AdminTravels toast={toast} onViewCircuits={handleViewCircuits} />}
          {activeTab === "tours" && <AdminTours toast={toast} initialSlug={circuitsSlug} />}
          {activeTab === "users" && isAdmin && <AdminUsers toast={toast} />}
        </motion.div>
      </AnimatePresence>
    </div>
  );
};

export default AdminPanel;
