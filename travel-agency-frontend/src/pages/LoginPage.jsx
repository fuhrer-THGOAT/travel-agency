import { useState } from "react";
import { login as apiLogin } from "../api/client";
import { useAuth } from "../context/AuthContext";
import Input from "../components/ui/Input";
import Button from "../components/ui/Button";
import { C } from "../theme";
import { motion } from "framer-motion";
import { ArrowLeft, Compass } from "lucide-react";

const LoginPage = ({ onSuccess, onBrowse }) => {
  const { login } = useAuth();
  const [email, setEmail] = useState("admin@example.com");
  const [password, setPassword] = useState("password");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const submit = async () => {
    setLoading(true);
    setError("");
    try {
      const data = await apiLogin(email, password);
      login(data.data, data.authorization.token);
      onSuccess();
    } catch (e) {
      setError(e.message || "Identifiants invalides.");
    } finally {
      setLoading(false);
    }
  };

  const handleKey = (e) => { if (e.key === "Enter") submit(); };

  return (
    <div style={{
      minHeight: "100vh",
      background: `linear-gradient(135deg, ${C.ink} 0%, #1a252f 100%)`,
      position: "relative",
      display: "flex", alignItems: "center", justifyContent: "center", padding: 20,
      overflow: "hidden"
    }}>
      {/* Background Decor */}
      <div style={{
        position: "absolute", top: "-10%", right: "-10%",
        width: "50vw", height: "50vw", borderRadius: "50%",
        background: "radial-gradient(circle, rgba(212, 175, 55, 0.1) 0%, rgba(212, 175, 55, 0) 70%)",
        pointerEvents: "none"
      }} />
      <div style={{
        position: "absolute", bottom: "-20%", left: "-10%",
        width: "60vw", height: "60vw", borderRadius: "50%",
        background: "radial-gradient(circle, rgba(255, 248, 220, 0.05) 0%, rgba(255, 248, 220, 0) 70%)",
        pointerEvents: "none"
      }} />

      <motion.button
        whileHover={{ x: -5, backgroundColor: "rgba(255,255,255,0.15)" }}
        whileTap={{ scale: 0.95 }}
        onClick={onBrowse}
        style={{
          position: "fixed", top: 24, left: 24,
          background: "rgba(255,255,255,0.05)", color: C.white,
          border: "1px solid rgba(255,255,255,0.1)",
          backdropFilter: "blur(8px)",
          borderRadius: 8, padding: "8px 16px",
          cursor: "pointer", fontSize: 14, fontWeight: 600,
          fontFamily: "'Crimson Pro', Georgia, serif",
          display: "flex", alignItems: "center", gap: 8, zIndex: 10
        }}
      >
        <ArrowLeft size={18} /> Parcourir les voyages
      </motion.button>

      <motion.div 
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        style={{ width: "100%", maxWidth: 420, position: "relative", zIndex: 1 }}
      >
        <div style={{ textAlign: "center", marginBottom: 40 }}>
          <motion.div 
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.3, type: "spring", stiffness: 200 }}
            style={{ display: "inline-flex", justifyContent: "center", marginBottom: 16 }}
          >
            <Compass color={C.gold} size={48} />
          </motion.div>
          
          <div style={{ fontSize: 14, letterSpacing: "0.25em", color: C.gold, textTransform: "uppercase", marginBottom: 8 }}>
            Bon retour
          </div>
          <h1 style={{
            fontFamily: "'Playfair Display', Georgia, serif",
            fontSize: 48, color: C.white, margin: 0, lineHeight: 1.1,
            textShadow: "0 4px 12px rgba(0,0,0,0.3)"
          }}>
            Travel<span style={{ fontStyle: "italic", color: C.gold }}>Agency</span>
          </h1>
          <motion.div 
            initial={{ width: 0 }}
            animate={{ width: 60 }}
            transition={{ delay: 0.5, duration: 0.6 }}
            style={{ height: 2, background: C.gold, margin: "24px auto 0", borderRadius: 2 }} 
          />
        </div>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.5 }}
          className="glass-panel"
          style={{
            background: "rgba(255, 255, 255, 0.95)", borderRadius: 16,
            padding: 40, display: "flex", flexDirection: "column", gap: 24,
            boxShadow: "0 20px 40px rgba(0,0,0,0.2)"
          }}
        >
          <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
            <Input
              label="E-mail"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              onKeyDown={handleKey}
            />
            <Input
              label="Mot de passe"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              onKeyDown={handleKey}
            />
          </div>

          {error && (
            <motion.p 
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              style={{ margin: 0, fontSize: 14, color: C.danger, background: C.dangerBg, padding: "8px 12px", borderRadius: 6, borderLeft: `3px solid ${C.danger}` }}
            >
              {error}
            </motion.p>
          )}

          <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
            <Button onClick={submit} disabled={loading} size="lg" fullWidth style={{
              background: `linear-gradient(135deg, ${C.gold} 0%, ${C.goldDark} 100%)`,
              border: "none", color: C.white, fontWeight: 700, letterSpacing: "0.5px",
              boxShadow: "0 8px 16px rgba(212, 175, 55, 0.25)"
            }}>
              {loading ? "Connexion en cours…" : "Se connecter"}
            </Button>
          </motion.div>

          <p style={{ margin: 0, fontSize: 13, color: C.inkLight, textAlign: "center", borderTop: `1px solid ${C.sand}`, paddingTop: 16 }}>
            Identifiants par défaut : <br />
            <strong style={{ color: C.inkMid }}>admin@example.com / password</strong>
          </p>
        </motion.div>
      </motion.div>
    </div>
  );
};

export default LoginPage;
