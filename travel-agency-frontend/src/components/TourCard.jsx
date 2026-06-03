import { C } from "../theme";
import { formatTourDateRange } from "../utils/formatDate";
import { motion } from "framer-motion";
import { Calendar, Users, ChevronRight } from "lucide-react";

const TourCard = ({ tour }) => (
  <motion.div 
    whileHover={{ x: 8, backgroundColor: "rgba(255, 255, 255, 0.9)" }}
    transition={{ type: "spring", stiffness: 300, damping: 20 }}
    className="glass-panel"
    style={{
      background: C.white,
      borderRadius: 16, padding: "24px 32px",
      display: "flex", alignItems: "center",
      justifyContent: "space-between",
      flexWrap: "wrap", gap: 20,
      cursor: "pointer",
      position: "relative",
      overflow: "hidden"
    }}
  >
    <div style={{
      position: "absolute", left: 0, top: 0, bottom: 0, width: 4,
      background: `linear-gradient(to bottom, ${C.gold}, ${C.goldDark})`
    }} />

    <div style={{ flex: "1 1 300px" }}>
      <h4 style={{
        fontFamily: "'Playfair Display', Georgia, serif",
        fontSize: 22, margin: "0 0 12px", color: C.ink,
      }}>
        {tour.name}
      </h4>
      <div style={{ display: "flex", flexWrap: "wrap", gap: 16 }}>
        <span style={{ fontSize: 14, color: C.inkMid, display: "flex", alignItems: "center", gap: 6 }}>
          <Calendar size={16} color={C.gold} /> 
          {formatTourDateRange(tour.start_date, tour.end_date, tour.start_time)}
        </span>
        <span style={{ fontSize: 14, color: C.inkMid, display: "flex", alignItems: "center", gap: 6 }}>
          <Users size={16} color={C.teal} /> 
          Capacité : <strong style={{ color: C.ink }}>{tour.capacity}</strong>
        </span>
      </div>
    </div>
    
    <div style={{ textAlign: "right", display: "flex", alignItems: "center", gap: 24 }}>
      <div>
        <div style={{
          fontFamily: "'Playfair Display', Georgia, serif",
          fontSize: 32, fontWeight: 700, color: C.teal,
          background: `linear-gradient(135deg, ${C.teal} 0%, #0A3D3B 100%)`,
          WebkitBackgroundClip: "text",
          WebkitTextFillColor: "transparent"
        }}>
          {Number(tour.price).toLocaleString("fr-MA", { minimumFractionDigits: 2, maximumFractionDigits: 2 })} <span style={{ fontSize: 20 }}>MAD</span>
        </div>
        <div style={{ fontSize: 12, color: C.inkLight, marginTop: 4, textTransform: "uppercase", letterSpacing: "1px" }}>par personne</div>
      </div>
      
      <motion.div 
        whileHover={{ x: 4 }}
        style={{ width: 40, height: 40, borderRadius: "50%", background: C.sand, display: "flex", alignItems: "center", justifyContent: "center", color: C.gold }}
      >
        <ChevronRight size={20} />
      </motion.div>
    </div>
  </motion.div>
);

export default TourCard;
