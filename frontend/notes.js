const token = sessionStorage.getItem("token");

if (!token) {
  window.location.replace("login.html");
} else {
  carregarNotes();
}

async function carregarNotes() {
  const missatgeError = document.querySelector("#error");

  try {
    const resposta = await fetch(
      "http://localhost:3000/api/notes/me",
      {
        headers: {
          Authorization: `Bearer ${token}`
        }
      }
    );

    if (resposta.status === 401) {
      sessionStorage.removeItem("token");
      sessionStorage.removeItem("usuari");
      window.location.replace("login.html");
      return;
    }

    if (!resposta.ok) {
      missatgeError.textContent = "No s'han pogut carregar les notes.";
      return;
    }

    const dades = await resposta.json();
    const contenidor = document.querySelector("#notes");
    contenidor.replaceChildren();

    if (dades.length === 0) {
        contenidor.textContent = "No tens mòduls disponibles.";
        return;
    }

    const taula = document.createElement("table");

    const capçalera = taula.createTHead().insertRow();

    for (const titol of ["Codi", "Mòdul", "Nota", "Comentari"]) {
        const cel·la = document.createElement("th");
        cel·la.textContent = titol;
        capçalera.appendChild(cel·la);
    }

    const cos = taula.createTBody();

    for (const nota of dades) {
    const fila = cos.insertRow();

    const valors = [
        nota.modulCodi,
        nota.modulNom,
        nota.valor ?? "Sense nota",
        nota.comentari || "Sense comentari"
    ];

    for (const valor of valors) {
        const cel·la = fila.insertCell();
        cel·la.textContent = valor;
    }
    }

    contenidor.appendChild(taula);
  } catch (error) {
    missatgeError.textContent = "No s'ha pogut connectar amb el servidor.";
  }
}

document.querySelector("#logout").addEventListener("click", async () => {
  try {
    await fetch("http://localhost:3000/api/auth/logout", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${token}`
      },
      credentials: "include"
    });
  } catch (error) {
    console.error(error);
  } finally {
    sessionStorage.removeItem("token");
    sessionStorage.removeItem("usuari");
    window.location.replace("login.html");
  }
});