import { useState, useEffect, useCallback } from "react";
import { getTravels } from "../api/client";
import { useAuth } from "../context/AuthContext";
import TravelCard from "../components/TravelCard";
import Pagination from "../components/ui/Pagination";
import { C } from "../theme";
import { motion, AnimatePresence } from "framer-motion";
import { MapPin } from "lucide-react";
import PageBackground from "../components/PageBackground";

// Skeleton Loader for Travels
const TravelsSkeleton = () => (
  <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))", gap: 32 }}>
    {[1, 2, 3, 4, 5, 6].map((i) => (
      <div key={i} style={{
        background: C.white, borderRadius: 16, border: `1px solid ${C.sandDark}`,
        overflow: "hidden", display: "flex", flexDirection: "column", height: 400
      }}>
        <div className="shimmer" style={{ height: 220, width: "100%" }} />
        <div style={{ padding: 24, display: "flex", flexDirection: "column", gap: 16, flexGrow: 1 }}>
          <div className="shimmer" style={{ height: 16, width: "100%", borderRadius: 4 }} />
          <div className="shimmer" style={{ height: 16, width: "80%", borderRadius: 4 }} />
          <div className="shimmer" style={{ height: 16, width: "90%", borderRadius: 4 }} />
          <div style={{ marginTop: "auto", display: "flex", justifyContent: "space-between" }}>
            <div className="shimmer" style={{ height: 14, width: 80, borderRadius: 4 }} />
            <div className="shimmer" style={{ height: 14, width: 100, borderRadius: 4 }} />
          </div>
        </div>
      </div>
    ))}
  </div>
);

const TravelsPage = ({ onSelectTravel }) => {
  const { token } = useAuth();
  const [travels, setTravels] = useState([]);
  const [meta, setMeta] = useState(null);
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(true);

  const fetchTravels = useCallback(async (p = 1) => {
    setLoading(true);
    try {
      const data = await getTravels(p, token);
      setTravels(data.data);
      setMeta(data.meta);
    } catch (_) {}
    setLoading(false);
  }, [token]);

  useEffect(() => { fetchTravels(page); }, [page, fetchTravels]);

  return (
    <div style={{ minHeight: "100vh" }}>
      {/* Hero Section */}
      <div style={{
        position: "relative",
        background: `url('https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80') center/cover no-repeat`,
        minHeight: "50vh", display: "flex", alignItems: "center", justifyContent: "center",
        padding: "80px 32px"
      }}>
        <div style={{
          position: "absolute", top: 0, left: 0, right: 0, bottom: 0,
          background: "linear-gradient(to bottom, rgba(44, 62, 80, 0.4), rgba(44, 62, 80, 0.8))"
        }} />
        
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="glass-panel"
          style={{
            position: "relative", zIndex: 1,
            background: "rgba(255, 255, 255, 0.1)", backdropFilter: "blur(12px)",
            padding: "48px 56px", borderRadius: 24, textAlign: "center",
            maxWidth: 800, border: "1px solid rgba(255, 255, 255, 0.2)"
          }}
        >
          <motion.div 
            initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ delay: 0.3 }}
            style={{ display: "inline-flex", marginBottom: 16 }}
          >
            <MapPin color={C.gold} size={40} />
          </motion.div>
          <p style={{ fontSize: 14, letterSpacing: "0.3em", color: C.gold, textTransform: "uppercase", margin: "0 0 16px", fontWeight: 700 }}>
            Des voyages sur mesure à travers le monde
          </p>
          <h1 style={{
            fontFamily: "'Playfair Display', Georgia, serif",
            fontSize: 64, color: C.white, margin: 0, lineHeight: 1.1,
            textShadow: "0 4px 12px rgba(0,0,0,0.3)"
          }}>
            Découvrez le monde
          </h1>
          <p style={{ color: "rgba(255,255,255,0.9)", fontSize: 18, margin: "24px auto 0", lineHeight: 1.7, fontWeight: 400 }}>
            Des expériences de voyage artisanales avec des circuits soigneusement planifiés, des hébergements de luxe et une transparence totale.
          </p>
        </motion.div>
      </div>

      {/* Travels grid */}
      <div style={{ position: "relative", maxWidth: 1200, margin: "0 auto", padding: "80px 32px" }}>
        <PageBackground />
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          style={{ marginBottom: 48, textAlign: "center" }}
        >
          <div style={{ fontSize: 14, letterSpacing: "0.2em", color: C.gold, textTransform: "uppercase", marginBottom: 12, fontWeight: 700 }}>
            Explorez le monde
          </div>
          <h2 style={{ fontFamily: "'Playfair Display', Georgia, serif", fontSize: 42, margin: 0, color: C.ink }}>
            Nos Destinations Exclusives
          </h2>
          <div style={{ width: 60, height: 2, background: C.gold, margin: "24px auto 0" }} />
        </motion.div>

        <AnimatePresence mode="wait">
          {loading ? (
            <motion.div key="loader" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
              <TravelsSkeleton />
            </motion.div>
          ) : (
            <motion.div key="grid" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(320px, 1fr))", gap: 32 }}>
                {travels.length === 0 && (
                  <p style={{ color: C.inkLight, gridColumn: "1 / -1", textAlign: "center", fontSize: 18 }}>
                    Aucune destination disponible pour le moment.
                  </p>
                )}
                {travels.map((t, i) => (
                  <motion.div
                    key={t.id}
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-50px" }}
                    transition={{ delay: i * 0.1 }}
                  >
                    <TravelCard travel={t} onClick={onSelectTravel} />
                  </motion.div>
                ))}
              </div>
              
              <div style={{ marginTop: 48, display: "flex", justifyContent: "center" }}>
                <Pagination meta={meta} onPage={setPage} />
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};

export default TravelsPage;
