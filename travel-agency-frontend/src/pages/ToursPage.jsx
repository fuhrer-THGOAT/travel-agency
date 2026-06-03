import { useState, useCallback } from "react";
import { getTours } from "../api/client";
import { useAuth } from "../context/AuthContext";
import TourCard from "../components/TourCard";
import Spinner from "../components/ui/Spinner";
import Pagination from "../components/ui/Pagination";
import Button from "../components/ui/Button";
import Input from "../components/ui/Input";
import Select from "../components/ui/Select";
import { C } from "../theme";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowLeft, Filter, SlidersHorizontal } from "lucide-react";
import PageBackground from "../components/PageBackground";

const INITIAL_FILTERS = { priceFrom: "", priceTo: "", dateFrom: "", dateTo: "", sortPrice: "" };

const ToursPage = ({ travel, onBack }) => {
  const { token } = useAuth();
  const [tours, setTours] = useState([]);
  const [meta, setMeta] = useState(null);
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(false);
  const [filters, setFilters] = useState(INITIAL_FILTERS);
  const [appliedFilters, setAppliedFilters] = useState(INITIAL_FILTERS);
  const [showFilters, setShowFilters] = useState(false);

  const fetchTours = useCallback(async (p = 1, f = appliedFilters) => {
    setLoading(true);
    try {
      const data = await getTours(travel.slug, f, p, token);
      setTours(data.data);
      setMeta(data.meta);
    } catch (_) {}
    setLoading(false);
  }, [travel.slug, token, appliedFilters]);

  // Initial load
  useState(() => { fetchTours(1, INITIAL_FILTERS); });

  const applyFilters = () => {
    setAppliedFilters(filters);
    setPage(1);
    fetchTours(1, filters);
    setShowFilters(false);
  };

  const resetFilters = () => {
    setFilters(INITIAL_FILTERS);
    setAppliedFilters(INITIAL_FILTERS);
    setPage(1);
    fetchTours(1, INITIAL_FILTERS);
  };

  const setFilter = (key) => (e) => setFilters((f) => ({ ...f, [key]: e.target.value }));

  return (
    <div style={{ position: "relative", maxWidth: 1000, margin: "0 auto", padding: "40px 32px 80px" }}>
      <PageBackground variant="tours" />
      <motion.button
        whileHover={{ x: -5, color: C.goldDark }}
        onClick={onBack}
        style={{
          background: "none", border: "none", cursor: "pointer",
          color: C.gold, fontSize: 15, fontWeight: 700,
          padding: "0 0 32px", display: "flex", alignItems: "center", gap: 8,
          fontFamily: "'Crimson Pro', Georgia, serif", textTransform: "uppercase", letterSpacing: "1px"
        }}
      >
        <ArrowLeft size={18} /> Retour aux voyages
      </motion.button>

      {/* Travel header */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
        style={{ marginBottom: 40, textAlign: "center" }}
      >
        <div style={{ fontSize: 13, letterSpacing: "0.2em", color: C.gold, textTransform: "uppercase", marginBottom: 12, fontWeight: 700 }}>
          {travel.number_of_days} jours · {travel.number_of_nights} nuits
        </div>
        <h2 style={{ fontFamily: "'Playfair Display', Georgia, serif", fontSize: 48, margin: "0 0 16px", color: C.ink }}>
          {travel.name}
        </h2>
        {travel.description && (
          <p style={{ color: C.inkMid, margin: "0 auto", maxWidth: 700, lineHeight: 1.7, fontSize: 16 }}>
            {travel.description}
          </p>
        )}
      </motion.div>

      {/* Filter Toggle */}
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 24, borderBottom: `1px solid ${C.sandDark}`, paddingBottom: 16 }}>
        <h3 style={{ fontFamily: "'Playfair Display', Georgia, serif", fontSize: 24, color: C.ink, margin: 0 }}>
          Circuits Disponibles
        </h3>
        <Button variant="outline" onClick={() => setShowFilters(!showFilters)} style={{ display: "flex", alignItems: "center", gap: 8 }}>
          <SlidersHorizontal size={16} /> Filtres
        </Button>
      </div>

      {/* Animated Filter Bar */}
      <AnimatePresence>
        {showFilters && (
          <motion.div 
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            style={{ overflow: "hidden", marginBottom: 32 }}
          >
            <div className="glass-panel" style={{ background: C.sand, borderRadius: 16, padding: 32 }}>
              <div style={{ display: "flex", alignItems: "center", gap: 8, fontSize: 14, fontWeight: 700, color: C.inkMid, letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: 20 }}>
                <Filter size={18} /> Affiner votre recherche
              </div>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(180px, 1fr))", gap: 20 }}>
                <Input label="Prix min (MAD)" type="number" value={filters.priceFrom} onChange={setFilter("priceFrom")} />
                <Input label="Prix max (MAD)" type="number" value={filters.priceTo} onChange={setFilter("priceTo")} />
                <Input label="Début" type="date" value={filters.dateFrom} onChange={setFilter("dateFrom")} />
                <Input label="Fin" type="date" value={filters.dateTo} onChange={setFilter("dateTo")} />
                <Select label="Trier" value={filters.sortPrice} onChange={setFilter("sortPrice")}>
                  <option value="">Pertinence</option>
                  <option value="asc">Prix croissant</option>
                  <option value="desc">Prix décroissant</option>
                </Select>
              </div>
              <div style={{ display: "flex", gap: 12, marginTop: 24, justifyContent: "flex-end" }}>
                <Button onClick={resetFilters} variant="outline">Réinitialiser</Button>
                <Button onClick={applyFilters} style={{ background: C.gold, color: C.white, border: "none" }}>Rechercher</Button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Tours list */}
      <AnimatePresence mode="wait">
        {loading ? (
          <motion.div key="loader" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} style={{ padding: "40px 0" }}>
            <Spinner />
          </motion.div>
        ) : (
          <motion.div key="list" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            {tours.length === 0 && (
              <div style={{ textAlign: "center", padding: "60px 0", background: C.white, borderRadius: 16, border: `1px dashed ${C.sandDark}` }}>
                <p style={{ color: C.inkLight, fontSize: 18, fontFamily: "'Crimson Pro'" }}>
                  Aucun circuit ne correspond à vos critères de recherche pour le moment.
                </p>
                <Button onClick={resetFilters} variant="outline" style={{ marginTop: 16 }}>Voir tous les circuits</Button>
              </div>
            )}
            <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
              {tours.map((tour, i) => (
                <motion.div
                  key={tour.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.05 }}
                >
                  <TourCard tour={tour} />
                </motion.div>
              ))}
            </div>
            {tours.length > 0 && (
              <div style={{ marginTop: 40, display: "flex", justifyContent: "center" }}>
                <Pagination meta={meta} onPage={(p) => { setPage(p); fetchTours(p); }} />
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default ToursPage;
