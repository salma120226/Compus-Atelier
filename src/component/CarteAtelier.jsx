export default function CarteAtelier({ titre, niveau, places }) {
  const niveaux = { Debutant: "Débutant", Avance: "Avancé" };

  return (
    <article>
      <h3>{titre}</h3>
      <p>Niveau : {niveaux[niveau]}</p>
      <p>Places : {places}</p>
      <button>S’inscrire</button>
    </article>
  );
}