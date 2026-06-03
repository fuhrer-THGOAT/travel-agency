import { useAuth } from "../context/AuthContext";
import { C } from "../theme";
import { motion } from "framer-motion";
import { User, LogOut, Compass } from "lucide-react";
import { useState } from "react";

const Header = ({ page, onNavigate }) => {
  const { user, logout, isEditor } = useAuth();
  const [dropdownOpen, setDropdownOpen] = useState(false);

  const navItems = [
    { id: "travels", label: "Voyages" },
    ...(isEditor ? [{ id: "admin", label: "Administration" }] : []),
  ];

  const handleLogout = async () => {
    await logout();
    setDropdownOpen(false);
    onNavigate("travels");
  };

  return (
    <header className="glass-panel" style={{
      position: "sticky", top: 0, zIndex: 100,
      padding: "0 32px", height: 72,
      display: "flex", alignItems: "center", justifyContent: "space-between",
      background: "rgba(255, 255, 255, 0.85)",
      borderBottom: `1px solid ${C.sandDark}`
    }}>
      <motion.div
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => onNavigate("travels")}
        style={{ cursor: "pointer", display: "flex", alignItems: "center", gap: 8 }}
      >
        <Compass color={C.gold} size={28} />
        <span style={{
          fontFamily: "'Playfair Display', Georgia, serif",
          fontSize: 24, color: C.ink, fontWeight: 700
        }}>
          Travel<span style={{ color: C.gold, fontStyle: "italic" }}>Agency</span>
        </span>
      </motion.div>

      <nav style={{ display: "flex", alignItems: "center", gap: 8 }}>
        {navItems.map((n) => (
          <motion.button
            key={n.id}
            whileHover={{ backgroundColor: "rgba(212, 175, 55, 0.1)" }}
            whileTap={{ scale: 0.95 }}
            onClick={() => onNavigate(n.id)}
            style={{
              background: "transparent",
              color: page === n.id ? C.gold : C.inkMid,
              border: "none", cursor: "pointer",
              fontFamily: "'Crimson Pro', Georgia, serif",
              fontSize: 16, fontWeight: 600,
              padding: "8px 16px", borderRadius: 8,
              position: "relative"
            }}
          >
            {n.label}
            {page === n.id && (
              <motion.div
                layoutId="activeTab"
                style={{
                  position: "absolute",
                  bottom: 0, left: "15%", right: "15%",
                  height: 2, background: C.gold,
                  borderRadius: 2
                }}
              />
            )}
          </motion.button>
        ))}

        {user ? (
          <div style={{ position: "relative", marginLeft: 16 }}>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setDropdownOpen(!dropdownOpen)}
              style={{
                display: "flex", alignItems: "center", gap: 8,
                background: C.sand, border: `1px solid ${C.sandDark}`,
                padding: "6px 12px", borderRadius: 20, cursor: "pointer",
                color: C.ink
              }}
            >
              <User size={18} color={C.inkMid} />
              <span style={{ fontSize: 14, fontWeight: 600, fontFamily: "'Crimson Pro'" }}>
                {user.name}
              </span>
            </motion.button>
            
            {dropdownOpen && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 10 }}
                style={{
                  position: "absolute", top: "100%", right: 0, marginTop: 8,
                  background: C.white, borderRadius: 8,
                  boxShadow: "0 10px 25px rgba(0,0,0,0.1)", border: `1px solid ${C.sandDark}`,
                  padding: 8, minWidth: 160, zIndex: 101
                }}
              >
                <motion.button
                  whileHover={{ backgroundColor: C.dangerBg, color: C.danger }}
                  onClick={handleLogout}
                  style={{
                    width: "100%", display: "flex", alignItems: "center", gap: 8,
                    background: "transparent", border: "none", padding: "10px 12px",
                    borderRadius: 6, cursor: "pointer", color: C.inkMid,
                    fontSize: 14, fontFamily: "'Crimson Pro'"
                  }}
                >
                  <LogOut size={16} />
                  Se déconnecter
                </motion.button>
              </motion.div>
            )}
          </div>
        ) : (
          <motion.button
            whileHover={{ scale: 1.05, boxShadow: "0 4px 12px rgba(212, 175, 55, 0.3)" }}
            whileTap={{ scale: 0.95 }}
            onClick={() => onNavigate("login")}
            style={{
              background: C.gold, color: C.white, border: "none",
              cursor: "pointer",
              fontFamily: "'Crimson Pro', Georgia, serif",
              fontSize: 15, fontWeight: 600,
              padding: "10px 24px", borderRadius: 24, marginLeft: 16,
            }}
          >
            Se connecter
          </motion.button>
        )}
      </nav>
    </header>
  );
};

export default Header;
