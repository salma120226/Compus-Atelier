export function placesLibres(atelier, inscriptions) {
  return atelier.places - inscriptions.filter((i) => i.atelierId === atelier.id).length;
}