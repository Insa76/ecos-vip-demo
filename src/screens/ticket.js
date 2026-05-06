import { navigate } from "../router.js"

export function Ticket() {

  const el = document.createElement("div")
  el.className = "ticket-screen"

  el.innerHTML = `
    <div class="ticket-card">

      <h1>Entrada Confirmada</h1>
      <p>Acceso VIP</p>
      <p>SALON CONVENCIONES GALA</p>

      <div class="ticket-user">
        Invitado VIP - Gastón Martina
      </div>

      <button id="goWallet" class="primary-btn">
        Ver mi pulsera
      </button>

    </div>
  `

  const btn = el.querySelector("#goWallet")

if (btn) {
  btn.onclick = () => navigate("wallet")
} else {
  console.error("Botón goWallet no encontrado")
}
  

  return el
}