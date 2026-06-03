import Badge from "./ui/Badge";
import { C } from "../theme";
import { motion } from "framer-motion";
import { Clock, ArrowRight } from "lucide-react";

// Gradient fallbacks if images fail to load
const CARD_GRADIENTS = [
  "linear-gradient(135deg, #1a5276 0%, #2c3e50 100%)",
  "linear-gradient(135deg, #0e6655 0%, #1a5276 100%)",
  "linear-gradient(135deg, #7d6608 0%, #b7950b 100%)",
  "linear-gradient(135deg, #6c3461 0%, #2c3e50 100%)",
  "linear-gradient(135deg, #1b4f72 0%, #154360 100%)",
];

// We no longer need random images, we use our branded default image
const getTravelImage = () => {
  return "/default-travel.png";
};

const TravelCard = ({ travel, onClick }) => {
  const imageUrl = travel.image_url || getTravelImage();
  const hash = String(travel.id).split("").reduce((acc, c) => acc + c.charCodeAt(0), 0);
  const fallbackGradient = CARD_GRADIENTS[hash % CARD_GRADIENTS.length];

  return (
    <motion.div
      whileHover={{ y: -8, scale: 1.02 }}
      transition={{ duration: 0.3, ease: "easeOut" }}
      style={{
        background: C.white,
        border: `1px solid ${C.sandDark}`,
        borderRadius: 16,
        overflow: "hidden",
        cursor: "pointer",
        display: "flex",
        flexDirection: "column",
        boxShadow: "0 10px 30px rgba(0,0,0,0.05)",
      }}
      onClick={() => onClick(travel)}
    >
      <div style={{ position: "relative", height: 220, overflow: "hidden", background: fallbackGradient }}>
        <motion.div 
          whileHover={{ scale: 1.1 }}
          transition={{ duration: 0.8 }}
          style={{
            position: "absolute",
            top: 0, left: 0, right: 0, bottom: 0,
            backgroundImage: `url(${imageUrl})`,
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
        />
        <div style={{
          position: "absolute", top: 0, left: 0, right: 0, bottom: 0,
          background: "linear-gradient(to bottom, rgba(0,0,0,0.1) 0%, rgba(0,0,0,0.6) 100%)",
        }} />
        <div style={{ position: "absolute", top: 16, right: 16 }}>
          <Badge color={C.gold} bg="rgba(255,255,255,0.9)">
            <div style={{ display: "flex", alignItems: "center", gap: 4, fontWeight: 700 }}>
              <Clock size={14} /> {travel.number_of_days}j / {travel.number_of_nights}n
            </div>
          </Badge>
        </div>
        <h3 style={{
          position: "absolute", bottom: 16, left: 20, right: 20,
          fontFamily: "'Playfair Display', Georgia, serif",
          fontSize: 26, color: C.white,
          margin: 0, lineHeight: 1.2,
          textShadow: "0 2px 8px rgba(0,0,0,0.5)"
        }}>
          {travel.name}
        </h3>
      </div>
      
      <div style={{ padding: "24px 20px", display: "flex", flexDirection: "column", flexGrow: 1 }}>
        <p style={{ fontSize: 15, color: C.inkMid, lineHeight: 1.6, margin: "0 0 20px", flexGrow: 1 }}>
          {travel.description
            ? travel.description.length > 110
              ? travel.description.slice(0, 110) + "…"
              : travel.description
            : "Aucune description disponible pour ce voyage merveilleux."}
        </p>
        
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", borderTop: `1px solid ${C.sand}`, paddingTop: 16 }}>
          <span style={{ fontSize: 13, color: C.inkLight, fontStyle: "italic", fontFamily: "'Crimson Pro'" }}>
            /{travel.slug}
          </span>
          <motion.div
            whileHover={{ x: 5 }}
            style={{
              display: "flex", alignItems: "center", gap: 6,
              color: C.goldDark, fontSize: 14, fontWeight: 700,
              fontFamily: "'Crimson Pro', Georgia, serif",
              textTransform: "uppercase", letterSpacing: "0.5px"
            }}
          >
            Voir les circuits <ArrowRight size={16} />
          </motion.div>
        </div>
      </div>
    </motion.div>
  );
};

export default TravelCard;
