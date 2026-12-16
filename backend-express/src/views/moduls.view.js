export function modulView(modul) {
  return {
    id: modul.id,
    codi: modul.codi,
    nom: modul.nom,
    curs: modul.curs_nom
  };
}

export function modulsView(moduls) {
  return moduls.map(modulView);
}
