import { useState, useEffect } from "react";
import Entete from "./components/Entete";
import PiedDePage from "./components/PiedDePage";
import AppRoutes from "./routes/AppRoutes";
import { ateliers } from "./data/ateliers";
import { placesLibres } from "./utils/placesLibres";

export default function App() {
  const [inscriptions, setInscriptions] = useState([]);
  const [message, setMessage] = useState("");
  const [intervenants, setIntervenants] = useState([]);
  const [statut, setStatut] = useState("chargement");
  const [essai, setEssai] = useState(0);

  useEffect(() => {
    const controller = new AbortController();

    async function charger() {
      try {
        const response = await fetch("http://127.0.0.1:4000/intervenants", {
          signal: controller.signal,
        });
        if (!response.ok) throw new Error("Erreur HTTP");
        setIntervenants(await response.json());
        setStatut("succes");
      } catch (erreur) {
        if (erreur.name !== "AbortError") setStatut("erreur");
      }
    }

    charger();
    return () => controller.abort();
  }, [essai]);

  const liste = ateliers.map((a) => ({
    ...a,
    places: placesLibres(a, inscriptions),
    intervenant: intervenants.find((p) => p.atelierId === a.id)?.nom ?? "À confirmer",
  }));

  function reessayer() {
    setStatut("chargement");
    setEssai(essai + 1);
  }

  // retourne un message d'erreur, ou null si tout va bien
  function inscrire(atelierId, nom, email) {
    const atelier = liste.find((a) => a.id === atelierId);
    const courriel = email.trim().toLowerCase();

    if (atelier.places === 0) return "Atelier complet.";

    const doublon = inscriptions.some(
      (i) => i.atelierId === atelierId && i.email === courriel
    );
    if (doublon) return "Ce courriel est déjà inscrit.";

    setInscriptions([
      ...inscriptions,
      { id: crypto.randomUUID(), atelierId, nom: nom.trim(), email: courriel },
    ]);
    setMessage("Inscription confirmée !");
    return null;
  }

  function annuler(id) {
    setInscriptions(inscriptions.filter((i) => i.id !== id));
    setMessage("");
  }

  return (
    <>
      <header><Entete /></header>
      <main>
        <AppRoutes
          liste={liste}
          ateliers={ateliers}
          inscriptions={inscriptions}
          statut={statut}
          message={message}
          onReessayer={reessayer}
          onInscrire={inscrire}
          onAnnuler={annuler}
        />
      </main>
      <footer><PiedDePage /></footer>
    </>
  );
}