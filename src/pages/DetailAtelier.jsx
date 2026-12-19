import { useParams, Link, useNavigate } from "react-router-dom";
import FormulaireInscription from "../components/FormulaireInscription";

export default function DetailAtelier({ liste, onInscrire }) {
  const { id } = useParams();
  const navigate = useNavigate();
  const atelier = liste.find((a) => a.id === id);

  if (!atelier) {
    return (
      <>
        <h2>Atelier introuvable</h2>
        <Link to="/ateliers">Retour à la liste</Link>
      </>
    );
  }

  const niveaux = { Debutant: "Débutant", Avance: "Avancé" };

  function inscrire(nom, email) {
    const erreur = onInscrire(atelier.id, nom, email);
    if (!erreur) navigate("/inscriptions");
    return erreur;
  }

  return (
    <>
      <h2>{atelier.titre}</h2>
      <p>Niveau : {niveaux[atelier.niveau]}</p>
      <p>Intervenant : {atelier.intervenant}</p>
      <p>{atelier.places === 0 ? "Complet" : `Places libres : ${atelier.places}`}</p>
      {atelier.places === 1 && <p>Dernière place</p>}

      {atelier.places > 0 && (
        <FormulaireInscription
          key={atelier.id}
          atelierId={atelier.id}
          titre={atelier.titre}
          onInscrire={inscrire}
          onAnnuler={() => navigate("/ateliers")}
        />
      )}

      <p><Link to="/ateliers">Retour au catalogue</Link></p>
    </>
  );
}