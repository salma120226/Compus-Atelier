export default function CarteAtelier({ id, titre, niveau, places, intervenant, selectionne, onChoisir }) {
  const niveaux = { Debutant: "Débutant", Avance: "Avancé" };

  return (
    <article className={selectionne ? "selectionnee" : ""}>
      <h3>{titre}</h3>
      <p>Niveau : {niveaux[niveau]}</p>
      <p>Intervenant : {intervenant}</p>
      <p>{places === 0 ? "Complet" : `Places libres : ${places}`}</p>
      {places === 1 && <p>Dernière place</p>}
      <button onClick={() => onChoisir(id)} disabled={places === 0}>
        S’inscrire
      </button>
    </article>
  );
}
