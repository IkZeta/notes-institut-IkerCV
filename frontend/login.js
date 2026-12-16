const formulari = document.querySelector("#loginForm");
const missatgeError = document.querySelector("#error");

formulari.addEventListener("submit", async (event) => {
  event.preventDefault();
  missatgeError.textContent = "";

  const email = document.querySelector("#email").value;
  const password = document.querySelector("#password").value;

  try {
    const resposta = await fetch("http://localhost:3000/api/auth/login", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({ email, password })
    });

    const dades = await resposta.json();

    if (!resposta.ok) {
      missatgeError.textContent = "Correu o contrasenya incorrectes.";
      return;
    }

    sessionStorage.setItem("token", dades.token);
    sessionStorage.setItem("usuari", JSON.stringify(dades.usuari));

    window.location.href = dades.redireccio;
  } catch (error) {
    missatgeError.textContent = "No s'ha pogut connectar amb el servidor.";
  }
});