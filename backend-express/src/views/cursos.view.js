export function cursoView(curso) {
  return {
    id: curso.id,
    nom: curso.nom,
    descripcio: curso.descripcio
  };
}

export function cursosView(cursos) {
  return cursos.map(cursoView);
}
