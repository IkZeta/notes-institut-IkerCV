const token = sessionStorage.getItem("token");
const missatge = document.querySelector("#missatge");
const contenidor = document.querySelector("#avaluacions");

if (!token) {
  window.location.replace("login.html");
} else {
  carregarAvaluacions();
}

function comprovarSessio(resposta) {
  if (resposta.status === 401) {
    sessionStorage.removeItem("token");
    sessionStorage.removeItem("usuari");
    window.location.replace("login.html");
    return false;
  }

  return true;
}

async function carregarAvaluacions() {
  try {
    const resposta = await fetch(
      "http://localhost:3000/api/notes/me",
      {
        headers: {
          Authorization: `Bearer ${token}`
        }
      }
    );

    if (!comprovarSessio(resposta)) return;

    if (!resposta.ok) {
      throw new Error("No s'han pogut carregar les avaluacions.");
    }

    const dades = await resposta.json();
    contenidor.replaceChildren();

    if (dades.length === 0) {
      missatge.textContent = "No tens alumnes assignats.";
      return;
    }

    for (const nota of dades) {
      const formulari = document.createElement("form");
      formulari.className = "avaluacio";

      const titol = document.createElement("h2");
      titol.textContent =
        `${nota.alumneNom} — ${nota.modulCodi}: ${nota.modulNom}`;

      const etiquetaNota = document.createElement("label");
      etiquetaNota.textContent = "Nota ";

      const entradaNota = document.createElement("input");
      entradaNota.type = "number";
      entradaNota.min = "0";
      entradaNota.max = "10";
      entradaNota.step = "0.01";
      entradaNota.required = true;
      entradaNota.value = nota.valor ?? "";

      etiquetaNota.appendChild(entradaNota);

      const etiquetaComentari = document.createElement("label");
      etiquetaComentari.textContent = "Comentari ";

      const entradaComentari = document.createElement("textarea");
      entradaComentari.value = nota.comentari ?? "";

      etiquetaComentari.appendChild(entradaComentari);

      const boto = document.createElement("button");
      boto.type = "submit";
      boto.textContent = "Guardar";

      formulari.append(titol, etiquetaNota, etiquetaComentari, boto);
      contenidor.appendChild(formulari);

      formulari.addEventListener("submit", async (event) => {
        event.preventDefault();
        missatge.textContent = "";
        boto.disabled = true;

        try {
          const resposta = await fetch(
            `http://localhost:3000/api/notes/alumnes/${nota.alumneId}/moduls/${nota.modulId}`,
            {
              method: "PUT",
              headers: {
                "Content-Type": "application/json",
                Authorization: `Bearer ${token}`
              },
              body: JSON.stringify({
                valor: Number(entradaNota.value),
                comentari: entradaComentari.value
              })
            }
          );

          if (!comprovarSessio(resposta)) return;

          if (!resposta.ok) {
            throw new Error("No s'ha pogut guardar l'avaluació.");
          }

          missatge.textContent = "Avaluació guardada correctament.";
        } catch (error) {
          missatge.textContent = error.message;
        } finally {
          boto.disabled = false;
        }
      });
    }
  } catch (error) {
    missatge.textContent = error.message;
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