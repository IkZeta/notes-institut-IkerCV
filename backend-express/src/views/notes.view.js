export function noteView(nota) {
  return {
    alumneId: nota.alumne_id,
    alumneNom: nota.alumne_nom ?? null,
    cursNom: nota.curs_nom ?? null,
    modulId: nota.modul_id,
    modulCodi: nota.modul_codi ?? null,
    modulNom: nota.modul_nom ?? null,
    valor: Number(nota.valor),
    comentari: nota.comentari ?? '',
    actualitzatA: nota.actualitzat_a ?? null
  };
}

export function notesView(notes) {
  return notes.map(noteView);
}
