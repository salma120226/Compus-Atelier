import CarteAtelier from "./CarteAtelier";

export default function ListeAteliers({ ateliers, idSelectionne, onChoisir }) {
  if (ateliers.length === 0) {
    return <p>Aucun atelier trouvé</p>;
  }

  return (
    <div className="grille">
      {ateliers.map((atelier) => (
        <CarteAtelier
          key={atelier.id}
          {...atelier}
          selectionne={atelier.id === idSelectionne}
          onChoisir={onChoisir}
        />
      ))}
    </div>
  );
}
