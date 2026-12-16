export function usuariView(usuari) {
  return {
    id: usuari.id,
    email: usuari.email,
    nom: usuari.nom,
    rol: usuari.rol,
    alumneId: usuari.alumneId ?? usuari.alumne_id ?? null,
    professorId: usuari.professorId ?? usuari.professor_id ?? null,
    exp: usuari.exp ?? null
  };
}

export function loginView(resultat) {
  return {
    token: resultat.token,
    tokenType: 'Bearer',
    expira_a: resultat.expira_a,
    usuari: usuariView(resultat.usuari),
    redireccio: resultat.redireccio
  };
}
