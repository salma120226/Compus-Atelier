import { Link } from "react-router-dom";

export default function Introuvable() {
  return (
    <>
      <h2>Page introuvable (404)</h2>
      <Link to="/">Retour à l'accueil</Link>
    </>
  );
}