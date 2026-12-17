import { useState, useEffect } from "react";
import Chrono from "./Chrono";

export default function FormulaireInscription({ atelierId, titre, onInscrire, onAnnuler }) {
  const [nom, setNom] = useState("");
  const [email, setEmail] = useState("");
  const [confirme, setConfirme] = useState(false);
  const [erreurs, setErreurs] = useState({});

  // Ex7 : titre de l'onglet
  useEffect(() => {
    const ancien = document.title;
    document.title = `Inscription : ${titre}`;
    return () => {
      document.title = ancien;
    };
  }, [atelierId, titre]);

  function envoyer(e) {
    e.preventDefault();
    const nouvelles = {};
    if (nom.trim().length < 2) nouvelles.nom = "Au moins 2 caractères.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) nouvelles.email = "Courriel invalide.";
    if (!confirme) nouvelles.confirme = "Confirmation obligatoire.";

    if (Object.keys(nouvelles).length === 0) {
      const refus = onInscrire(nom, email);
      if (refus) nouvelles.email = refus;
    }
    setErreurs(nouvelles);
  }

  return (
    <form onSubmit={envoyer} noValidate>
      <h2>Inscription : {titre}</h2>
      <Chrono />

      <label>
        Nom
        <input value={nom} onChange={(e) => setNom(e.target.value)} />
      </label>
      {erreurs.nom && <p>{erreurs.nom}</p>}

      <label>
        Courriel
        <input type="email" required value={email} onChange={(e) => setEmail(e.target.value)} />
      </label>
      {erreurs.email && <p>{erreurs.email}</p>}

      <label>
        <input type="checkbox" checked={confirme} onChange={(e) => setConfirme(e.target.checked)} />
        Je confirme ma participation
      </label>
      {erreurs.confirme && <p>{erreurs.confirme}</p>}

      <button type="submit">Valider</button>
      <button type="button" onClick={onAnnuler}>Annuler le choix</button>
    </form>
  );
}