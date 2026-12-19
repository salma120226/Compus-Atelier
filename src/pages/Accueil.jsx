import { Link } from "react-router-dom";

export default function Accueil() {
  return (
    <>
      <h2>Bienvenue sur Campus Ateliers</h2>
      <p>Consultez les ateliers techniques et réservez votre place.</p>
      <Link to="/ateliers">Voir le catalogue</Link>
    </>
  );
}