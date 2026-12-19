import { Routes, Route } from "react-router-dom";
import Accueil from "../pages/Accueil";
import Catalogue from "../pages/Catalogue";
import DetailAtelier from "../pages/DetailAtelier";
import MesInscriptions from "../pages/MesInscriptions";
import Introuvable from "../pages/Introuvable";

export default function AppRoutes({
  liste, ateliers, inscriptions, statut, message,
  onReessayer, onInscrire, onAnnuler,
}) {
  return (
    <Routes>
      <Route path="/" element={<Accueil />} />
      <Route
        path="/ateliers"
        element={<Catalogue liste={liste} statut={statut} onReessayer={onReessayer} />}
      />
      <Route
        path="/ateliers/:id"
        element={<DetailAtelier liste={liste} onInscrire={onInscrire} />}
      />
      <Route
        path="/inscriptions"
        element={
          <MesInscriptions
            inscriptions={inscriptions}
            ateliers={ateliers}
            message={message}
            onAnnuler={onAnnuler}
          />
        }
      />
      <Route path="*" element={<Introuvable />} />
    </Routes>
  );
}