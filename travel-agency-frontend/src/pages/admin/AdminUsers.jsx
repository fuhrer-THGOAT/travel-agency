import { useState, useEffect, useCallback } from "react";
import { getUsers, createUser, deleteUser } from "../../api/client";
import { useAuth } from "../../context/AuthContext";
import Button from "../../components/ui/Button";
import Input from "../../components/ui/Input";
import Select from "../../components/ui/Select";
import Modal from "../../components/ui/Modal";
import Spinner from "../../components/ui/Spinner";
import { C } from "../../theme";
import { motion, AnimatePresence } from "framer-motion";
import { Users as UsersIcon, UserPlus, Trash2, Shield, User } from "lucide-react";

const EMPTY_FORM = { name: "", email: "", password: "", role: "editor" };

const ROLE_LABELS = { admin: "Administrateur", editor: "Éditeur" };
const ROLE_COLORS = { admin: C.teal, editor: C.gold };
const ROLE_ICONS = { admin: Shield, editor: User };

const RoleBadge = ({ roles }) => {
  if (!roles || roles.length === 0)
    return <span style={{ color: C.inkLight, fontSize: 12 }}>—</span>;
  
  const roleName = roles[0].name;
  const Icon = ROLE_ICONS[roleName] || User;
  
  return (
    <span style={{
      fontSize: 12, fontWeight: 700, letterSpacing: "0.5px",
      background: ROLE_COLORS[roleName] ? `${ROLE_COLORS[roleName]}15` : C.sand,
      color: ROLE_COLORS[roleName] ?? C.inkMid, 
      padding: "6px 12px", borderRadius: 20,
      textTransform: "uppercase", whiteSpace: "nowrap",
      display: "inline-flex", alignItems: "center", gap: 6,
      border: `1px solid ${ROLE_COLORS[roleName] ? `${ROLE_COLORS[roleName]}40` : C.sandDark}`
    }}>
      <Icon size={14} />
      {ROLE_LABELS[roleName] ?? roleName}
    </span>
  );
};

const AdminUsers = ({ toast }) => {
  const { token, user: currentUser } = useAuth();
  const [users, setUsers]           = useState([]);
  const [loading, setLoading]       = useState(true);
  const [createModal, setCreateModal] = useState(false);
  const [deleteModal, setDeleteModal] = useState(null); 
  const [form, setForm]             = useState(EMPTY_FORM);
  const [saving, setSaving]         = useState(false);

  const fetchUsers = useCallback(async () => {
    setLoading(true);
    try {
      const d = await getUsers(token);
      setUsers(d.data);
    } catch (e) {
      toast("Erreur lors du chargement des utilisateurs.", "error");
    }
    setLoading(false);
  }, [token]);

  useEffect(() => { fetchUsers(); }, [fetchUsers]);

  const setField = (key) => (e) => setForm((f) => ({ ...f, [key]: e.target.value }));

  const handleCreate = async () => {
    setSaving(true);
    try {
      await createUser(form, token);
      toast("Utilisateur créé avec succès !", "success");
      setCreateModal(false);
      setForm(EMPTY_FORM);
      fetchUsers();
    } catch (e) {
      toast(e.message || "Erreur lors de la création.", "error");
    }
    setSaving(false);
  };

  const handleDelete = async () => {
    if (!deleteModal) return;
    setSaving(true);
    try {
      await deleteUser(deleteModal.id, token);
      toast("Utilisateur supprimé avec succès !", "success");
      setDeleteModal(null);
      fetchUsers();
    } catch (e) {
      toast(e.message || "Erreur lors de la suppression.", "error");
    }
    setSaving(false);
  };

  return (
    <div>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 24, flexWrap: "wrap", gap: 16 }}>
        <h3 style={{ fontFamily: "'Playfair Display', Georgia, serif", fontSize: 24, color: C.ink, margin: 0, display: "flex", alignItems: "center", gap: 8 }}>
          <UsersIcon color={C.goldDark} /> Gestion des Utilisateurs
        </h3>
        <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
          <span style={{ fontSize: 14, color: C.inkMid, fontWeight: 600, fontFamily: "'Crimson Pro'" }}>
            {loading ? "Chargement…" : `${users.length} utilisateur${users.length !== 1 ? "s" : ""}`}
          </span>
          <Button onClick={() => setCreateModal(true)} style={{ background: C.gold, color: C.white, border: "none", display: "flex", alignItems: "center", gap: 6 }}>
            <UserPlus size={16} /> Nouvel Utilisateur
          </Button>
        </div>
      </div>

      {loading ? <div style={{ padding: "40px 0" }}><Spinner /></div> : (
        <div style={{ background: C.white, borderRadius: 16, border: `1px solid ${C.sandDark}`, overflow: "hidden", boxShadow: "0 4px 20px rgba(0,0,0,0.03)" }}>
          <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 15 }}>
            <thead>
              <tr style={{ background: C.sand, borderBottom: `1.5px solid ${C.sandDark}` }}>
                <th style={thStyle}>Utilisateur</th>
                <th style={thStyle}>Contact</th>
                <th style={thStyle}>Rôle</th>
                <th style={{ ...thStyle, width: 120, textAlign: "right" }}>Actions</th>
              </tr>
            </thead>
            <tbody>
              <AnimatePresence>
                {users.length === 0 ? (
                  <tr>
                    <td colSpan="4" style={{ padding: "32px 16px", textAlign: "center", color: C.inkLight, fontFamily: "'Crimson Pro'" }}>
                      Aucun utilisateur trouvé.
                    </td>
                  </tr>
                ) : (
                  users.map((u, i) => (
                    <motion.tr
                      key={u.id}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: i * 0.05 }}
                      style={{
                        borderBottom: `1px solid ${C.sand}`,
                        background: u.id === currentUser?.id ? "rgba(212, 175, 55, 0.05)" : "transparent",
                        transition: "background-color 0.2s"
                      }}
                      onMouseEnter={(e) => { if(u.id !== currentUser?.id) e.currentTarget.style.backgroundColor = "rgba(245, 230, 211, 0.3)" }}
                      onMouseLeave={(e) => { if(u.id !== currentUser?.id) e.currentTarget.style.backgroundColor = "transparent" }}
                    >
                      <td style={tdStyle}>
                        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                          <div style={{ width: 36, height: 36, borderRadius: "50%", background: C.sandDark, display: "flex", alignItems: "center", justifyContent: "center", color: C.ink, fontWeight: 700, fontSize: 14 }}>
                            {u.name.charAt(0).toUpperCase()}
                          </div>
                          <div>
                            <span style={{ fontWeight: 600, color: C.ink }}>{u.name}</span>
                            {u.id === currentUser?.id && (
                              <span style={{ marginLeft: 8, fontSize: 12, color: C.goldDark, fontWeight: 700 }}>(Vous)</span>
                            )}
                          </div>
                        </div>
                      </td>
                      <td style={{ ...tdStyle, color: C.inkMid }}>{u.email}</td>
                      <td style={tdStyle}><RoleBadge roles={u.role} /></td>
                      <td style={{ ...tdStyle, textAlign: "right" }}>
                        <Button
                          variant="outline"
                          size="sm"
                          disabled={u.id === currentUser?.id}
                          style={u.id !== currentUser?.id ? { color: C.danger, borderColor: C.dangerBg, display: "inline-flex", alignItems: "center", gap: 6 } : { display: "inline-flex", alignItems: "center", gap: 6 }}
                          onClick={() => setDeleteModal(u)}
                        >
                          <Trash2 size={14} /> Supprimer
                        </Button>
                      </td>
                    </motion.tr>
                  ))
                )}
              </AnimatePresence>
            </tbody>
          </table>
        </div>
      )}

      {/* Create modal */}
      {createModal && (
        <Modal title="Créer un Utilisateur" onClose={() => setCreateModal(false)}>
          <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
            <Input label="Nom complet" value={form.name} onChange={setField("name")} />
            <Input label="E-mail" type="email" value={form.email} onChange={setField("email")} />
            <Input label="Mot de passe provisoire" type="password" value={form.password} onChange={setField("password")} />
            <Select label="Rôle d'accès" value={form.role} onChange={setField("role")}>
              <option value="editor">Éditeur (Gère les voyages)</option>
              <option value="admin">Administrateur (Accès total)</option>
            </Select>
            <div style={{ display: "flex", gap: 12, marginTop: 8, justifyContent: "flex-end" }}>
              <Button onClick={() => setCreateModal(false)} variant="outline">Annuler</Button>
              <Button onClick={handleCreate} disabled={saving} style={{ background: C.gold, color: C.white, border: "none" }}>
                {saving ? "Création…" : "Créer le compte"}
              </Button>
            </div>
          </div>
        </Modal>
      )}

      {/* Delete confirmation modal */}
      {deleteModal && (
        <Modal title="Supprimer l'utilisateur" onClose={() => setDeleteModal(null)}>
          <div style={{ padding: "10px 0" }}>
            <p style={{ color: C.inkMid, marginBottom: 16, fontSize: 15 }}>
              Êtes-vous sûr de vouloir supprimer l'utilisateur suivant ?
            </p>
            <div style={{
              background: C.sand, borderRadius: 12, padding: "16px 20px",
              marginBottom: 24, display: "flex", flexDirection: "column", gap: 8,
              border: `1px solid ${C.sandDark}`
            }}>
              <span style={{ fontWeight: 700, color: C.ink, fontSize: 18 }}>{deleteModal.name}</span>
              <span style={{ fontSize: 14, color: C.inkMid }}>{deleteModal.email}</span>
              <div style={{ marginTop: 4 }}><RoleBadge roles={deleteModal.role} /></div>
            </div>
            <p style={{ fontSize: 14, color: C.danger, marginBottom: 24, background: C.dangerBg, padding: "12px 16px", borderRadius: 8 }}>
              ⚠️ Cette action est irréversible. L'accès au système sera immédiatement révoqué pour cet utilisateur.
            </p>
            <div style={{ display: "flex", gap: 12, justifyContent: "flex-end" }}>
              <Button onClick={() => setDeleteModal(null)} variant="outline">Annuler</Button>
              <Button onClick={handleDelete} disabled={saving} style={{ background: C.danger, color: C.white, border: "none" }}>
                {saving ? "Suppression…" : "Supprimer définitivement"}
              </Button>
            </div>
          </div>
        </Modal>
      )}
    </div>
  );
};

const thStyle = {
  padding: "16px 24px",
  textAlign: "left",
  fontFamily: "'Crimson Pro', Georgia, serif",
  fontSize: 14,
  fontWeight: 700,
  color: C.inkMid,
  letterSpacing: "0.05em",
  textTransform: "uppercase"
};

const tdStyle = {
  padding: "16px 24px",
  verticalAlign: "middle",
};

export default AdminUsers;
