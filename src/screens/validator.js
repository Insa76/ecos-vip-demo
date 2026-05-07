import { navigate } from "../router.js";
import { demoState } from "../state.js";

export function Validator() {

  const el = document.createElement("div")

  el.className = "validator-screen"

  el.innerHTML = `
    <div class="scanner-container">

      <div class="scanner-ring"></div>

      <div class="scanner-core">
        <div class="scanner-pulse"></div>

        <span class="scanner-text">
          Escaneando pulsera...
          Bienvenido
        </span>
      </div>

    </div>
  `

  return el
}

/* =========================
   RESULT SCREEN
========================= */

function showResult(el) {
  const isInside = demoState.inside;

  el.innerHTML = `
    <div class="validator-result ${isInside ? "success" : "exit"}">

      <h1>
        ${isInside ? "✔ ACCESO PERMITIDO" : "👋 SALIDA REGISTRADA"}
      </h1>

      <p>
        ${isInside ? "Bienvenido al VIP" : "Gracias por venir"}
      </p>

    </div>
  `;

  setTimeout(() => {
    navigate("wallet");
  }, 1800);
}
