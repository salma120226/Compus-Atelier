import { useState, useEffect } from "react";
import Entete from "./components/Entete";
import ListeAteliers from "./components/ListeAteliers";
import FormulaireInscription from "./components/FormulaireInscription";
import PiedDePage from "./components/PiedDePage";
import { ateliers } from "./data/ateliers";

export default function App() {
  const [idSelectionne, setIdSelectionne] = useState(null);
  const [recherche, setRecherche] = useState("");
  const [disponibles, setDisponibles] = useState(false);
  const [inscriptions, setInscriptions] = useState([]);
  const [message, setMessage] = useState("");
  const [intervenants, setIntervenants] = useState([]);
  const [statut, setStatut] = useState("chargement");
  const [essai, setEssai] = useState(0);

  // Ex8 : charger les intervenants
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

  // places libres + nom de l'intervenant
  const liste = ateliers.map((a) => ({
    ...a,
    places: a.places - inscriptions.filter((i) => i.atelierId === a.id).length,
    intervenant:
      intervenants.find((p) => p.atelierId === a.id)?.nom ?? "À confirmer",
  }));

  const atelierChoisi = liste.find((a) => a.id === idSelectionne);

  const resultats = liste.filter((a) => {
    const texte = recherche.trim().toLowerCase();
    return a.titre.toLowerCase().includes(texte) && (!disponibles || a.places > 0);
  });

  function selectionner(id) {
    setIdSelectionne(id);
    setMessage("");
  }

  function reessayer() {
    setStatut("chargement");
    setEssai(essai + 1);
  }

  // retourne un message d'erreur, ou null si tout va bien
  function inscrire(nom, email) {
    const courriel = email.trim().toLowerCase();

    if (atelierChoisi.places === 0) return "Atelier complet.";

    const doublon = inscriptions.some(
      (i) => i.atelierId === atelierChoisi.id && i.email === courriel
    );
    if (doublon) return "Ce courriel est déjà inscrit.";

    setInscriptions([
      ...inscriptions,
      { id: crypto.randomUUID(), atelierId: atelierChoisi.id, nom: nom.trim(), email: courriel },
    ]);
    setIdSelectionne(null);
    setMessage("Inscription confirmée !");
    return null;
  }

  return (
    <>
      <header><Entete /></header>
      <main>
        {statut === "chargement" && <p>Chargement des intervenants...</p>}
        {statut === "erreur" && (
          <p>
            Impossible de charger les intervenants.{" "}
            <button onClick={reessayer}>Réessayer</button>
          </p>
        )}

        <input
          type="search"
          aria-label="Rechercher un atelier"
          placeholder="Rechercher..."
          value={recherche}
          onChange={(e) => setRecherche(e.target.value)}
        />
        <label>
          <input
            type="checkbox"
            checked={disponibles}
            onChange={(e) => setDisponibles(e.target.checked)}
          />
          Places disponibles uniquement
        </label>

        <p>Nombre d’ateliers : {resultats.length}</p>

        <ListeAteliers
          ateliers={resultats}
          idSelectionne={idSelectionne}
          onChoisir={selectionner}
        />

        {message && <p>{message}</p>}

        {atelierChoisi && (
          <FormulaireInscription
            key={idSelectionne}
            atelierId={atelierChoisi.id}
            titre={atelierChoisi.titre}
            onInscrire={inscrire}
            onAnnuler={() => setIdSelectionne(null)}
          />
        )}

        <h2>Inscriptions</h2>
        <ul>
          {inscriptions.map((i) => (
            <li key={i.id}>
              {i.nom} ({i.email}) : {ateliers.find((a) => a.id === i.atelierId).titre}
            </li>
          ))}
        </ul>
      </main>
      <footer><PiedDePage /></footer>
    </>
  );
}