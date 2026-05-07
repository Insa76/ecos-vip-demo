import { navigate } from "../router.js";
import { demoState } from "../state.js";

export function Wallet() {
  const el = document.createElement("div");
  el.className = "wallet-screen";

  const status = demoState.inside
    ? "🟢 Dentro del evento"
    : "🔴 Fuera del evento";

  el.innerHTML = `
    <div class="wallet-card">

      <p>
        SALON CONVENCIONES GALA 
      </p>

      <p>
        20 DE OCTUBRE, 2026
      </p>

      <h1>Gastón Martina</h1>

      <div class="wallet-user">
        ${demoState.name}
      </div>

      <div class="wallet-balance">
        $${demoState.balance.toLocaleString("es-AR")}
      </div>

      <div class="wallet-status">
        ${status}
      </div>

      <button id="scanBtn" class="primary-btn">
        Acceder al evento
      </button>

      <button id="consumeBtn" class="primary-btn">
  Consumir en el evento
</button>

    </div>
  `;

  el.querySelector("#scanBtn").onclick = () => {
    navigate("validator");
  };

  el.querySelector("#consumeBtn").onclick = () => {
  navigate("consume")
}

  return el;
}
