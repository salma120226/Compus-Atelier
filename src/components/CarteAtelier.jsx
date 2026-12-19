import { Link } from "react-router-dom";

export default function CarteAtelier({ id, titre, niveau, places, intervenant }) {
  const niveaux = { Debutant: "Débutant", Avance: "Avancé" };

  return (
    <article>
      <h3>{titre}</h3>
      <p>Niveau : {niveaux[niveau]}</p>
      <p>Intervenant : {intervenant}</p>
      <p>{places === 0 ? "Complet" : `Places libres : ${places}`}</p>
      {places === 1 && <p>Dernière place</p>}
      <Link to={`/ateliers/${id}`}>Voir la fiche</Link>
    </article>
  );
}