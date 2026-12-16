export function alumneView(alumne) {
  return {
    id: alumne.id,
    nom: alumne.nom,
    curs: alumne.curs,
    creat_a: alumne.creat_a
  };
}

export function alumnesView(alumnes) {
  return alumnes.map(alumneView);
}
