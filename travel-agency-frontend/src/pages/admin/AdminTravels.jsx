import { useState, useEffect } from "react";
import { getTravels, createTravel, updateTravel, deleteTravel } from "../../api/client";
import { useAuth } from "../../context/AuthContext";
import Button from "../../components/ui/Button";
import Input from "../../components/ui/Input";
import Modal from "../../components/ui/Modal";
import Spinner from "../../components/ui/Spinner";
import Pagination from "../../components/ui/Pagination";
import Badge from "../../components/ui/Badge";
import { C } from "../../theme";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, Edit, Trash2, Eye, Map } from "lucide-react";

const EMPTY_FORM = { name: "", description: "", number_of_days: "", is_public: true };

const AdminTravels = ({ toast, onViewCircuits }) => {
  const { token, isEditor } = useAuth();
  const [travels, setTravels] = useState([]);
  const [meta, setMeta] = useState(null);
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(true);
  const [modal, setModal] = useState(null); 
  const [deleteModal, setDeleteModal] = useState(null);
  const [form, setForm] = useState(EMPTY_FORM);
  const [saving, setSaving] = useState(false);

  const fetch_ = async (p = 1) => {
    setLoading(true);
    try {
      const d = await getTravels(p, token);
      setTravels(d.data);
      setMeta(d.meta);
    } catch (_) {}
    setLoading(false);
  };

  useEffect(() => { fetch_(page); }, [page]);

  const openCreate = () => { setForm(EMPTY_FORM); setModal("create"); };
  const openEdit = (t) => {
    setForm({ name: t.name, description: t.description || "", number_of_days: t.number_of_days, is_public: true });
    setModal({ edit: t });
  };

  const setField = (key) => (e) =>
    setForm((f) => ({ ...f, [key]: e.target.type === "checkbox" ? e.target.checked : e.target.value }));

  const submit = async () => {
    setSaving(true);
    try {
      const payload = { ...form, number_of_days: Number(form.number_of_days) };
      if (modal === "create") {
        await createTravel(payload, token);
        toast("Voyage créé avec succès !", "success");
      } else {
        await updateTravel(modal.edit.slug, payload, token);
        toast("Voyage modifié !", "success");
      }
      setModal(null);
      setPage(1);
      fetch_(1);
    } catch (e) {
      toast(e.message || "Erreur lors de l'enregistrement du voyage.", "error");
    }
    setSaving(false);
  };

  const confirmDelete = async () => {
    setSaving(true);
    try {
      await deleteTravel(deleteModal.slug, token);
      toast("Voyage supprimé avec succès !", "success");
      setDeleteModal(null);
      fetch_(page);
    } catch (e) {
      toast(e.message || "Erreur lors de la suppression.", "error");
    }
    setSaving(false);
  };

  return (
    <div>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 24 }}>
        <h3 style={{ fontFamily: "'Playfair Display', Georgia, serif", fontSize: 24, color: C.ink, margin: 0, display: "flex", alignItems: "center", gap: 8 }}>
          <Map color={C.goldDark} /> Liste des Voyages
        </h3>
        {isEditor && (
          <Button onClick={openCreate} style={{ background: C.gold, color: C.white, border: "none", display: "flex", alignItems: "center", gap: 6 }}>
            <Plus size={16} /> Nouveau Voyage
          </Button>
        )}
      </div>

      {loading ? <div style={{ padding: "40px 0" }}><Spinner /></div> : (
        <div style={{ background: C.white, borderRadius: 16, border: `1px solid ${C.sandDark}`, overflow: "hidden", boxShadow: "0 4px 20px rgba(0,0,0,0.03)" }}>
          {travels.length === 0 && <p style={{ color: C.inkLight, padding: 32, textAlign: "center" }}>Aucun voyage pour l'instant.</p>}
          
          <div style={{ display: "flex", flexDirection: "column" }}>
            <AnimatePresence>
              {travels.map((t, i) => (
                <motion.div 
                  key={t.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.05 }}
                  style={{
                    padding: "20px 24px",
                    borderBottom: i < travels.length - 1 ? `1px solid ${C.sand}` : "none",
                    display: "flex", alignItems: "center",
                    justifyContent: "space-between", gap: 16, flexWrap: "wrap",
                    transition: "background-color 0.2s"
                  }}
                  onMouseEnter={(e) => e.currentTarget.style.backgroundColor = C.sand}
                  onMouseLeave={(e) => e.currentTarget.style.backgroundColor = "transparent"}
                >
                  <div style={{ flex: "1 1 300px" }}>
                    <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 6 }}>
                      <h4 style={{ fontFamily: "'Playfair Display', Georgia, serif", fontSize: 18, margin: 0, color: C.ink }}>
                        {t.name}
                      </h4>
                      <Badge color={C.goldDark} bg={C.goldPale}>{t.number_of_days} jours</Badge>
                    </div>
                    <span style={{ fontSize: 13, color: C.inkLight, fontFamily: "'Crimson Pro'" }}>/{t.slug}</span>
                  </div>
                  
                  <div style={{ display: "flex", gap: 8 }}>
                    {onViewCircuits && (
                      <Button variant="outline" size="sm" style={{ color: C.teal, borderColor: C.tealLight, display: "flex", alignItems: "center", gap: 6 }} onClick={() => onViewCircuits(t.slug)}>
                        <Eye size={14} /> Circuits
                      </Button>
                    )}
                    <Button variant="outline" size="sm" style={{ display: "flex", alignItems: "center", gap: 6 }} onClick={() => openEdit(t)}>
                      <Edit size={14} /> Éditer
                    </Button>
                    {isEditor && (
                      <Button variant="outline" size="sm" style={{ color: C.danger, borderColor: C.dangerBg, display: "flex", alignItems: "center", gap: 6 }} onClick={() => setDeleteModal(t)}>
                        <Trash2 size={14} />
                      </Button>
                    )}
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        </div>
      )}
      
      {!loading && travels.length > 0 && (
        <div style={{ marginTop: 24, display: "flex", justifyContent: "center" }}>
          <Pagination meta={meta} onPage={setPage} />
        </div>
      )}

      {/* Forms Modal */}
      {modal && (
        <Modal title={modal === "create" ? "Nouveau Voyage" : "Modifier le voyage"} onClose={() => setModal(null)}>
          <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
            <Input label="Nom" value={form.name} onChange={setField("name")} />
            <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
              <label style={{ fontSize: 12, fontWeight: 700, color: C.inkMid, letterSpacing: "0.05em", textTransform: "uppercase" }}>
                Description
              </label>
              <textarea
                value={form.description}
                onChange={setField("description")}
                rows={4}
                style={{
                  fontFamily: "'Crimson Pro', Georgia, serif", fontSize: 16,
                  color: C.ink, background: C.white,
                  border: `1.5px solid ${C.sandDark}`,
                  borderRadius: 8, padding: "12px",
                  resize: "vertical", outline: "none",
                  transition: "border-color 0.2s"
                }}
                onFocus={(e) => e.target.style.borderColor = C.gold}
                onBlur={(e) => e.target.style.borderColor = C.sandDark}
              />
            </div>
            <Input label="Nombre de jours" type="number" value={form.number_of_days} onChange={setField("number_of_days")} />
            
            {isEditor && (
              <label style={{ display: "flex", alignItems: "center", gap: 10, fontSize: 15, cursor: "pointer", background: C.sand, padding: "12px 16px", borderRadius: 8 }}>
                <input type="checkbox" checked={form.is_public} onChange={setField("is_public")} style={{ accentColor: C.gold, width: 18, height: 18 }} />
                <span style={{ fontWeight: 600, color: C.ink }}>Rendre ce voyage public</span>
              </label>
            )}
            
            <div style={{ display: "flex", gap: 12, marginTop: 8, justifyContent: "flex-end" }}>
              <Button onClick={() => setModal(null)} variant="outline">Annuler</Button>
              <Button onClick={submit} disabled={saving} style={{ background: C.gold, color: C.white, border: "none" }}>
                {saving ? "Enregistrement…" : "Enregistrer"}
              </Button>
            </div>
          </div>
        </Modal>
      )}

      {/* Delete Modal */}
      {deleteModal && (
        <Modal title="Supprimer ce voyage" onClose={() => setDeleteModal(null)}>
          <div style={{ padding: "10px 0" }}>
            <p style={{ margin: "0 0 16px", color: C.inkMid, fontSize: 15 }}>
              Êtes-vous sûr de vouloir supprimer le voyage <strong>{deleteModal.name}</strong> ?
            </p>
            <p style={{ margin: "0 0 24px", color: C.danger, fontSize: 13, background: C.dangerBg, padding: "10px 14px", borderRadius: 8 }}>
              ⚠️ Cette action est irréversible et supprimera également tous les circuits associés.
            </p>
            <div style={{ display: "flex", gap: 12, justifyContent: "flex-end" }}>
              <Button onClick={() => setDeleteModal(null)} variant="outline">Annuler</Button>
              <Button onClick={confirmDelete} disabled={saving} style={{ background: C.danger, color: C.white, border: "none" }}>
                {saving ? "Suppression…" : "Supprimer définitivement"}
              </Button>
            </div>
          </div>
        </Modal>
      )}
    </div>
  );
};

export default AdminTravels;
