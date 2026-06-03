import { useState, useEffect } from "react";
import { getTravelers, createTraveler, deleteTraveler, downloadTravelerInvoice } from "../../api/client";
import { useAuth } from "../../context/AuthContext";
import Modal from "../../components/ui/Modal";
import Button from "../../components/ui/Button";
import Input from "../../components/ui/Input";
import Badge from "../../components/ui/Badge";
import Spinner from "../../components/ui/Spinner";
import { C } from "../../theme";
import { motion, AnimatePresence } from "framer-motion";
import { FileText, Trash2, UserPlus, Users } from "lucide-react";

const TravelersModal = ({ tour, onClose, toast }) => {
  const { token } = useAuth();
  const [travelers, setTravelers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [form, setForm] = useState({ full_name: "", cin: "", email: "", phone: "" });
  const [generatingId, setGeneratingId] = useState(null); 

  const fetchTravelers = async () => {
    setLoading(true);
    try {
      const d = await getTravelers(tour.id, token);
      setTravelers(d.data);
    } catch (e) {
      toast("Erreur de chargement des voyageurs", "error");
    }
    setLoading(false);
  };

  useEffect(() => {
    fetchTravelers();
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [tour.id]);

  const setField = (key) => (e) => setForm((f) => ({ ...f, [key]: e.target.value }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      await createTraveler(tour.id, form, token);
      toast("Voyageur ajouté !", "success");
      setForm({ full_name: "", cin: "", email: "", phone: "" });
      fetchTravelers();
    } catch (e) {
      toast(e.message || "Erreur lors de l'ajout", "error");
    }
    setSaving(false);
  };

  const handleDelete = async (travelerId) => {
    try {
      await deleteTraveler(tour.id, travelerId, token);
      toast("Voyageur supprimé !", "success");
      fetchTravelers();
    } catch (e) {
      toast("Erreur lors de la suppression", "error");
    }
  };

  const handleInvoice = async (t) => {
    setGeneratingId(t.id);
    try {
      await downloadTravelerInvoice(tour.id, t.id, token);
      toast("Facture téléchargée !", "success");
    } catch (e) {
      toast("Erreur lors de la génération de la facture", "error");
    }
    setGeneratingId(null);
  };

  const isFull = travelers.length >= tour.capacity;

  return (
    <Modal title={<div style={{ display: "flex", alignItems: "center", gap: 8 }}><Users color={C.goldDark} /> Gestion des Voyageurs</div>} onClose={onClose}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 20, background: C.sand, padding: "12px 16px", borderRadius: 12 }}>
        <h4 style={{ margin: 0, color: C.ink, fontFamily: "'Playfair Display', Georgia, serif", fontSize: 18 }}>{tour.name}</h4>
        <Badge color={C.goldDark} bg={C.goldPale} style={{ fontSize: 13, padding: "6px 12px" }}>
          {travelers.length} / {tour.capacity} inscrits
        </Badge>
      </div>

      {loading ? <div style={{ padding: "40px 0" }}><Spinner /></div> : (
        <div style={{ maxHeight: 350, overflowY: "auto", marginBottom: 24, border: `1px solid ${C.sandDark}`, borderRadius: 12 }}>
          <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 14 }}>
            <thead style={{ position: "sticky", top: 0, background: C.white, zIndex: 1, borderBottom: `2px solid ${C.sandDark}` }}>
              <tr style={{ textAlign: "left", color: C.inkMid, fontFamily: "'Crimson Pro'", textTransform: "uppercase", letterSpacing: "0.5px" }}>
                <th style={{ padding: "12px 16px", fontWeight: 700 }}>Nom complet</th>
                <th style={{ padding: "12px 16px", fontWeight: 700 }}>Contact</th>
                <th style={{ padding: "12px 16px", fontWeight: 700 }}>CIN</th>
                <th style={{ padding: "12px 16px", textAlign: "right", fontWeight: 700 }}>Actions</th>
              </tr>
            </thead>
            <tbody>
              <AnimatePresence>
                {travelers.length === 0 ? (
                  <tr><td colSpan="4" style={{ padding: "32px 16px", textAlign: "center", color: C.inkLight, fontFamily: "'Crimson Pro'" }}>Aucun voyageur inscrit.</td></tr>
                ) : (
                  travelers.map((t, i) => (
                    <motion.tr 
                      key={t.id} 
                      initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.05 }}
                      style={{ borderBottom: `1px solid ${C.sand}`, transition: "background-color 0.2s" }}
                      onMouseEnter={(e) => e.currentTarget.style.backgroundColor = "rgba(245, 230, 211, 0.3)"}
                      onMouseLeave={(e) => e.currentTarget.style.backgroundColor = "transparent"}
                    >
                      <td style={{ padding: "16px", fontWeight: 600, color: C.ink }}>{t.full_name}</td>
                      <td style={{ padding: "16px", color: C.inkMid }}>
                        <div>{t.email}</div>
                        <div style={{ fontSize: 12, marginTop: 2 }}>{t.phone}</div>
                      </td>
                      <td style={{ padding: "16px", color: C.inkLight, fontFamily: "monospace" }}>{t.cin}</td>
                      <td style={{ padding: "16px", textAlign: "right" }}>
                        <div style={{ display: "flex", gap: 8, justifyContent: "flex-end" }}>
                          <Button
                            variant="outline" size="sm"
                            disabled={generatingId === t.id} onClick={() => handleInvoice(t)}
                            style={{ color: C.goldDark, borderColor: C.goldPale, display: "flex", alignItems: "center", gap: 6, minWidth: 110, justifyContent: "center" }}
                          >
                            <FileText size={14} /> {generatingId === t.id ? "Génération…" : "Facture"}
                          </Button>
                          <Button
                            variant="outline" size="sm"
                            style={{ color: C.danger, borderColor: C.dangerBg, display: "flex", alignItems: "center", justifyContent: "center", padding: "6px 10px" }}
                            onClick={() => handleDelete(t.id)}
                            title="Supprimer"
                          >
                            <Trash2 size={14} />
                          </Button>
                        </div>
                      </td>
                    </motion.tr>
                  ))
                )}
              </AnimatePresence>
            </tbody>
          </table>
        </div>
      )}

      <div style={{ background: C.sand, borderRadius: 12, padding: 20 }}>
        {isFull ? (
          <div style={{ color: C.danger, fontWeight: 700, textAlign: "center", display: "flex", alignItems: "center", justifyContent: "center", gap: 8 }}>
            Ce circuit a atteint sa capacité maximale.
          </div>
        ) : (
          <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: 16 }}>
            <h5 style={{ margin: 0, fontFamily: "'Playfair Display', Georgia, serif", fontSize: 16, color: C.ink, display: "flex", alignItems: "center", gap: 8 }}>
              <UserPlus size={16} color={C.goldDark} /> Inscrire un voyageur
            </h5>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
              <Input label="Nom complet" value={form.full_name} onChange={setField("full_name")} required />
              <Input label="Numéro CIN" value={form.cin} onChange={setField("cin")} required />
              <Input label="Adresse e-mail" type="email" value={form.email} onChange={setField("email")} required />
              <Input label="Numéro de téléphone" value={form.phone} onChange={setField("phone")} required />
            </div>
            <div style={{ display: "flex", justifyContent: "flex-end", marginTop: 8 }}>
              <Button type="submit" disabled={saving} style={{ background: C.gold, color: C.white, border: "none" }}>
                {saving ? "Inscription en cours…" : "Confirmer l'inscription"}
              </Button>
            </div>
          </form>
        )}
      </div>
    </Modal>
  );
};

export default TravelersModal;
