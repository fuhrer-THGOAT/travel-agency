import { useState, useEffect } from "react";
import { getTravels, getTours, createTour, updateTour, deleteTour } from "../../api/client";
import { useAuth } from "../../context/AuthContext";
import Button from "../../components/ui/Button";
import Input from "../../components/ui/Input";
import Select from "../../components/ui/Select";
import Modal from "../../components/ui/Modal";
import Spinner from "../../components/ui/Spinner";
import TourCard from "../../components/TourCard";
import TravelersModal from "./TravelersModal";
import { formatTourDateRange } from "../../utils/formatDate";
import { C } from "../../theme";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, Users, Edit, Trash2, CalendarRange } from "lucide-react";

const EMPTY_FORM = { name: "", start_date: "", start_time: "", price: "", capacity: "" };

const AdminTours = ({ toast, initialSlug = "" }) => {
  const { token, isEditor } = useAuth();
  const [travels, setTravels] = useState([]);
  const [selectedSlug, setSelectedSlug] = useState(initialSlug);
  const [tours, setTours] = useState([]);
  const [loading, setLoading] = useState(false);
  const [modal, setModal] = useState(null); 
  const [deleteModal, setDeleteModal] = useState(null);
  const [travelersModal, setTravelersModal] = useState(null);
  const [form, setForm] = useState(EMPTY_FORM);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    const fetchAll = async () => {
      try {
        const d = await getTravels(1, token);
        setTravels(d.data);
      } catch (_) {}
    };
    fetchAll();
  }, [token]);

  useEffect(() => {
    if (initialSlug) {
      setSelectedSlug(initialSlug);
      fetchTours(initialSlug);
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [initialSlug]);

  const fetchTours = async (slug) => {
    if (!slug) return;
    setLoading(true);
    try {
      const d = await getTours(slug, {}, 1, token);
      setTours(d.data);
    } catch (_) {}
    setLoading(false);
  };

  const handleSelectTravel = (e) => {
    const slug = e.target.value;
    setSelectedSlug(slug);
    setTours([]);
    fetchTours(slug);
  };

  const openCreate = () => { setForm(EMPTY_FORM); setModal("create"); };
  const openEdit = (t) => {
    setForm({
      name: t.name,
      start_date: t.start_date,
      start_time: t.start_time ? t.start_time.slice(0, 5) : "",
      price: t.price,
      capacity: t.capacity,
    });
    setModal({ edit: t });
  };

  const setField = (key) => (e) => setForm((f) => ({ ...f, [key]: e.target.value }));

  const validateDate = () => {
    if (!form.start_date) {
      toast("La date de début est obligatoire.", "error");
      return false;
    }
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const selected = new Date(form.start_date);
    if (selected <= today) {
      toast("La date de début doit être postérieure à aujourd'hui.", "error");
      return false;
    }
    return true;
  };

  const submit = async () => {
    if (!selectedSlug) return;
    if (!validateDate()) return;
    setSaving(true);
    try {
      const payload = {
        ...form,
        price: Number(form.price),
        capacity: Number(form.capacity),
        start_time: form.start_time || null,
      };
      if (modal === "create") {
        await createTour(selectedSlug, payload, token);
        toast("Tour créé avec succès !", "success");
      } else {
        await updateTour(selectedSlug, modal.edit.id, payload, token);
        toast("Tour modifié avec succès !", "success");
      }
      setModal(null);
      setForm(EMPTY_FORM);
      fetchTours(selectedSlug);
    } catch (e) {
      const msg = e?.errors?.start_date?.[0] || e?.errors?.start_time?.[0] || e?.message || "Erreur lors de l'enregistrement.";
      toast(msg, "error");
    }
    setSaving(false);
  };

  const confirmDelete = async () => {
    setSaving(true);
    try {
      await deleteTour(selectedSlug, deleteModal.id, token);
      toast("Tour supprimé avec succès !", "success");
      setDeleteModal(null);
      fetchTours(selectedSlug);
    } catch (e) {
      toast(e.message || "Erreur lors de la suppression.", "error");
    }
    setSaving(false);
  };

  return (
    <div>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 24, flexWrap: "wrap", gap: 16 }}>
        <h3 style={{ fontFamily: "'Playfair Display', Georgia, serif", fontSize: 24, color: C.ink, margin: 0, display: "flex", alignItems: "center", gap: 8 }}>
          <CalendarRange color={C.goldDark} /> Circuits Programmés
        </h3>
        
        <div style={{ display: "flex", gap: 12, alignItems: "center", flexWrap: "wrap" }}>
          <div style={{ minWidth: 260 }}>
            <Select value={selectedSlug} onChange={handleSelectTravel}>
              <option value="">— Sélectionner un voyage —</option>
              {travels.map((t) => (
                <option key={t.id} value={t.slug}>
                  {t.name} ({t.number_of_days} j)
                </option>
              ))}
            </Select>
          </div>
          {isEditor && selectedSlug && (
            <Button onClick={openCreate} style={{ background: C.gold, color: C.white, border: "none", display: "flex", alignItems: "center", gap: 6 }}>
              <Plus size={16} /> Nouveau Tour
            </Button>
          )}
        </div>
      </div>

      {loading ? <div style={{ padding: "40px 0" }}><Spinner /></div> : (
        <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
          {!selectedSlug && (
            <div style={{ background: C.white, padding: 40, borderRadius: 16, border: `1px dashed ${C.sandDark}`, textAlign: "center" }}>
              <p style={{ color: C.inkLight, fontSize: 16, margin: 0, fontFamily: "'Crimson Pro'" }}>Sélectionnez un voyage ci-dessus pour gérer ses circuits.</p>
            </div>
          )}
          
          {selectedSlug && tours.length === 0 && !loading && (
            <div style={{ background: C.white, padding: 40, borderRadius: 16, border: `1px dashed ${C.sandDark}`, textAlign: "center" }}>
              <p style={{ color: C.inkLight, fontSize: 16, margin: 0, fontFamily: "'Crimson Pro'" }}>Aucun circuit programmé pour l'instant.</p>
            </div>
          )}

          <AnimatePresence>
            {tours.map((tour, i) => (
              <motion.div 
                key={tour.id} 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.05 }}
                style={{ display: "flex", flexDirection: "column", gap: 12 }}
              >
                <div style={{ pointerEvents: "none" }}>
                  <TourCard tour={tour} />
                </div>
                
                <div style={{ display: "flex", gap: 12, paddingLeft: 16, flexWrap: "wrap" }}>
                  <Button variant="outline" size="sm" style={{ display: "flex", alignItems: "center", gap: 6 }} onClick={() => setTravelersModal(tour)}>
                    <Users size={14} /> Gérer les voyageurs
                  </Button>
                  <Button variant="outline" size="sm" style={{ display: "flex", alignItems: "center", gap: 6 }} onClick={() => openEdit(tour)}>
                    <Edit size={14} /> Modifier le circuit
                  </Button>
                  {isEditor && (
                    <Button variant="outline" size="sm" style={{ color: C.danger, borderColor: C.dangerBg, display: "flex", alignItems: "center", gap: 6 }} onClick={() => setDeleteModal(tour)}>
                      <Trash2 size={14} /> Supprimer
                    </Button>
                  )}
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      )}

      {/* Form Modal */}
      {modal && (
        <Modal title={modal === "create" ? "Nouveau Tour" : "Modifier le Tour"} onClose={() => setModal(null)}>
          <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
            <Input label="Nom du circuit" value={form.name} onChange={setField("name")} />

            <div style={{ display: "flex", gap: 16 }}>
              <div style={{ flex: 1 }}>
                <Input label="Date de début" type="date" value={form.start_date} onChange={setField("start_date")} />
              </div>
              <div style={{ flex: 1 }}>
                <Input label="Heure de départ" type="time" value={form.start_time} onChange={setField("start_time")} />
              </div>
            </div>

            {modal !== "create" && modal.edit && (
              <div style={{ background: C.sand, padding: "10px 14px", borderRadius: 8 }}>
                <p style={{ fontSize: 13, color: C.inkMid, margin: 0 }}>
                  <strong style={{ color: C.ink }}>Période :</strong> {formatTourDateRange(modal.edit.start_date, modal.edit.end_date, modal.edit.start_time)}
                </p>
              </div>
            )}

            <div style={{ display: "flex", gap: 16 }}>
              <div style={{ flex: 1 }}>
                <Input label="Prix (MAD)" type="number" step="0.01" value={form.price} onChange={setField("price")} />
              </div>
              <div style={{ flex: 1 }}>
                <Input label="Capacité (Personnes)" type="number" value={form.capacity} onChange={setField("capacity")} />
              </div>
            </div>
            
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
        <Modal title="Supprimer le circuit" onClose={() => setDeleteModal(null)}>
          <div style={{ padding: "10px 0" }}>
            <p style={{ margin: "0 0 16px", color: C.inkMid, fontSize: 15 }}>
              Êtes-vous sûr de vouloir supprimer ce circuit programmé ?
            </p>
            <p style={{ margin: "0 0 24px", color: C.danger, fontSize: 13, background: C.dangerBg, padding: "10px 14px", borderRadius: 8 }}>
              ⚠️ Cette action est irréversible et supprimera également toutes les inscriptions des voyageurs.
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

      {travelersModal && (
        <TravelersModal 
          tour={travelersModal} 
          onClose={() => { setTravelersModal(null); fetchTours(selectedSlug); }} 
          toast={toast} 
        />
      )}
    </div>
  );
};

export default AdminTours;
