import { motion } from "framer-motion";
import { C } from "../theme";

/**
 * Ambient floating orbs + subtle compass rose watermark
 * for luxurious travel-themed page backgrounds.
 */

const CompassSVG = ({ size = 300, opacity = 0.04, style = {} }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 200 200"
    fill="none"
    style={{ position: "absolute", opacity, pointerEvents: "none", ...style }}
  >
    <circle cx="100" cy="100" r="95" stroke={C.gold} strokeWidth="0.5" />
    <circle cx="100" cy="100" r="80" stroke={C.gold} strokeWidth="0.3" />
    <circle cx="100" cy="100" r="60" stroke={C.gold} strokeWidth="0.3" />
    {/* Cardinal directions */}
    <line x1="100" y1="5" x2="100" y2="40" stroke={C.gold} strokeWidth="0.8" />
    <line x1="100" y1="160" x2="100" y2="195" stroke={C.gold} strokeWidth="0.8" />
    <line x1="5" y1="100" x2="40" y2="100" stroke={C.gold} strokeWidth="0.8" />
    <line x1="160" y1="100" x2="195" y2="100" stroke={C.gold} strokeWidth="0.8" />
    {/* Diagonal lines */}
    <line x1="30" y1="30" x2="55" y2="55" stroke={C.gold} strokeWidth="0.4" />
    <line x1="145" y1="145" x2="170" y2="170" stroke={C.gold} strokeWidth="0.4" />
    <line x1="170" y1="30" x2="145" y2="55" stroke={C.gold} strokeWidth="0.4" />
    <line x1="55" y1="145" x2="30" y2="170" stroke={C.gold} strokeWidth="0.4" />
    {/* Diamond pointer (North) */}
    <polygon points="100,10 106,50 100,42 94,50" fill={C.gold} opacity="0.6" />
    {/* Small ticks */}
    {[0, 30, 60, 120, 150, 210, 240, 300, 330].map((angle) => {
      const rad = (angle * Math.PI) / 180;
      const x1 = 100 + 92 * Math.sin(rad);
      const y1 = 100 - 92 * Math.cos(rad);
      const x2 = 100 + 85 * Math.sin(rad);
      const y2 = 100 - 85 * Math.cos(rad);
      return <line key={angle} x1={x1} y1={y1} x2={x2} y2={y2} stroke={C.gold} strokeWidth="0.4" />;
    })}
    {/* Center dot */}
    <circle cx="100" cy="100" r="3" fill={C.gold} opacity="0.5" />
    <circle cx="100" cy="100" r="1.5" fill={C.gold} opacity="0.8" />
    {/* Letters */}
    <text x="100" y="20" textAnchor="middle" fill={C.gold} fontSize="8" fontFamily="'Playfair Display', serif" opacity="0.7">N</text>
    <text x="100" y="192" textAnchor="middle" fill={C.gold} fontSize="8" fontFamily="'Playfair Display', serif" opacity="0.7">S</text>
    <text x="12" y="103" textAnchor="middle" fill={C.gold} fontSize="8" fontFamily="'Playfair Display', serif" opacity="0.7">O</text>
    <text x="188" y="103" textAnchor="middle" fill={C.gold} fontSize="8" fontFamily="'Playfair Display', serif" opacity="0.7">E</text>
  </svg>
);

const FloatingOrb = ({ size, color, top, left, delay = 0, duration = 20 }) => (
  <motion.div
    animate={{
      y: [0, -30, 0, 20, 0],
      x: [0, 15, -10, 5, 0],
      scale: [1, 1.1, 0.95, 1.05, 1],
    }}
    transition={{
      duration,
      repeat: Infinity,
      ease: "easeInOut",
      delay,
    }}
    style={{
      position: "absolute",
      top,
      left,
      width: size,
      height: size,
      borderRadius: "50%",
      background: color,
      filter: `blur(${size / 3}px)`,
      pointerEvents: "none",
      zIndex: 0,
    }}
  />
);

const DottedPath = ({ d, delay = 0 }) => (
  <motion.svg
    viewBox="0 0 1200 400"
    style={{
      position: "absolute",
      top: 0,
      left: 0,
      width: "100%",
      height: "100%",
      pointerEvents: "none",
      opacity: 0.06,
    }}
  >
    <motion.path
      d={d}
      fill="none"
      stroke={C.gold}
      strokeWidth="1.5"
      strokeDasharray="4 8"
      initial={{ pathLength: 0 }}
      animate={{ pathLength: 1 }}
      transition={{ duration: 4, delay, ease: "easeInOut" }}
    />
  </motion.svg>
);

const PageBackground = ({ variant = "default" }) => {
  return (
    <div
      style={{
        position: "absolute",
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        overflow: "hidden",
        pointerEvents: "none",
        zIndex: 0,
      }}
    >
      {/* Floating gradient orbs */}
      <FloatingOrb size={300} color="rgba(212, 175, 55, 0.06)" top="10%" left="5%" delay={0} duration={25} />
      <FloatingOrb size={200} color="rgba(245, 230, 211, 0.08)" top="60%" left="80%" delay={3} duration={20} />
      <FloatingOrb size={250} color="rgba(212, 175, 55, 0.04)" top="30%" left="70%" delay={6} duration={22} />
      <FloatingOrb size={180} color="rgba(232, 220, 200, 0.07)" top="75%" left="15%" delay={2} duration={18} />
      <FloatingOrb size={150} color="rgba(212, 175, 55, 0.05)" top="5%" left="50%" delay={8} duration={24} />

      {/* Compass watermarks */}
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ duration: 120, repeat: Infinity, ease: "linear" }}
        style={{ position: "absolute", top: "5%", right: "-5%", zIndex: 0 }}
      >
        <CompassSVG size={400} opacity={0.035} />
      </motion.div>

      <motion.div
        animate={{ rotate: -360 }}
        transition={{ duration: 180, repeat: Infinity, ease: "linear" }}
        style={{ position: "absolute", bottom: "10%", left: "-8%", zIndex: 0 }}
      >
        <CompassSVG size={350} opacity={0.025} />
      </motion.div>

      {/* Dotted flight paths */}
      {variant === "default" && (
        <>
          <DottedPath d="M 50 300 Q 300 100, 600 200 T 1150 120" delay={0.5} />
          <DottedPath d="M 100 50 Q 400 350, 800 150 T 1200 300" delay={2} />
        </>
      )}

      {/* Subtle grid pattern overlay */}
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          backgroundImage: `radial-gradient(circle, ${C.gold}08 1px, transparent 1px)`,
          backgroundSize: "40px 40px",
          opacity: 0.5,
        }}
      />
    </div>
  );
};

export default PageBackground;
