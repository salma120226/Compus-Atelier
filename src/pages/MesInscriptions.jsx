export default function MesInscriptions({ inscriptions, ateliers, message, onAnnuler }) {
  return (
    <>
      <h2>Mes inscriptions</h2>
      {message && <p>{message}</p>}

      {inscriptions.length === 0 ? (
        <p>Aucune inscription pour le moment.</p>
      ) : (
        <ul>
          {inscriptions.map((i) => (
            <li key={i.id}>
              {i.nom} ({i.email}) : {ateliers.find((a) => a.id === i.atelierId).titre}{" "}
              <button onClick={() => onAnnuler(i.id)}>Annuler</button>
            </li>
          ))}
        </ul>
      )}
    </>
  );
}