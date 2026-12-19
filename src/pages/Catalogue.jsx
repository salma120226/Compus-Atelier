import { useState } from "react";
import ListeAteliers from "../components/ListeAteliers";

export default function Catalogue({ liste, statut, onReessayer }) {
  const [recherche, setRecherche] = useState("");
  const [disponibles, setDisponibles] = useState(false);

  const texte = recherche.trim().toLowerCase();
  const resultats = liste.filter(
    (a) => a.titre.toLowerCase().includes(texte) && (!disponibles || a.places > 0)
  );

  return (
    <>
      <h2>Ateliers proposés</h2>

      {statut === "chargement" && <p>Chargement des intervenants...</p>}
      {statut === "erreur" && (
        <p>
          Impossible de charger les intervenants.{" "}
          <button onClick={onReessayer}>Réessayer</button>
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

      <p>Nombre d'ateliers : {resultats.length}</p>
      <ListeAteliers ateliers={resultats} />
    </>
  );
}