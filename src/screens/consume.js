import { navigate } from "../router.js"
import { demoState } from "../state.js"
import { showNarration } from "./narration.js"
import { Martini, QrCode, Camera, MessageCircle } from "lucide-react"

export function Consume() {

  const container = document.createElement("div")
  container.className = "pos-mainstage"

  const products = [

  {
    name: "CERVEZA",
    price: 4500,
    hue: 35,
    icon: `
      <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-beer-icon lucide-beer"><path d="M17 11h1a3 3 0 0 1 0 6h-1"/><path d="M9 12v6"/><path d="M13 12v6"/><path d="M14 7.5c-1 0-1.44.5-3 .5s-2-.5-3-.5-1.72.5-2.5.5a2.5 2.5 0 0 1 0-5c.78 0 1.57.5 2.5.5S9.44 2 11 2s2 1.5 3 1.5 1.72-.5 2.5-.5a2.5 2.5 0 0 1 0 5c-.78 0-1.5-.5-2.5-.5Z"/><path d="M5 8v12a2 2 0 0 0 2 2h8a2 2 0 0 0 2-2V8"/></svg>
    `
  },

  {
    name: "COCKTAIL",
    price: 3200,
    hue: 280,
    icon: `
      <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-martini-icon lucide-martini"><path d="M8 22h8"/><path d="M12 11v11"/><path d="m19 3-7 8-7-8Z"/></svg>
    `
  },

  {
    name: "CHAMPAGNE",
    price: 15800,
    hue: 340,
    icon: `
      <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-bottle-wine-icon lucide-bottle-wine"><path d="M10 3a1 1 0 0 1 1-1h2a1 1 0 0 1 1 1v2a6 6 0 0 0 1.2 3.6l.6.8A6 6 0 0 1 17 13v8a1 1 0 0 1-1 1H8a1 1 0 0 1-1-1v-8a6 6 0 0 1 1.2-3.6l.6-.8A6 6 0 0 0 10 5z"/><path d="M17 13h-4a1 1 0 0 0-1 1v3a1 1 0 0 0 1 1h4"/></svg>
    `
  }

]

  let total = 0
  let selectedProduct = null

  container.innerHTML = `

    <div class="laser-bg"></div>

    <div class="ambient-glow glow-bar-1"></div>
    <div class="ambient-glow glow-bar-2"></div>

    <header class="stage-header">

      <div>
        <h2>VIP BAR EXPERIENCE</h2>
        <span class="stage-active">
          PULSERA ACTIVA ●
        </span>
      </div>

      <div class="stage-balance">
        SALDO
        <strong id="walletBalance">
          $${demoState.balance.toLocaleString("es-AR")}
        </strong>
      </div>

    </header>

    <section class="stage-grid"></section>

    <footer class="stage-footer">

      <div class="stage-total">
        TOTAL
        <span id="totalValue">$0</span>
      </div>

      <button id="chargeBtn" class="stage-charge">
        PAGAR 
      </button>

    </footer>

    <!-- =====================
         SCAN OVERLAY
    ====================== -->

    <div id="scanOverlay" class="scan-overlay hidden">

      <div class="scanner-container">

        <div class="scanner-ring"></div>

        <div class="scanner-core">
          <div class="scanner-pulse"></div>

          <span class="scanner-text">
            Escaneando pulsera...
          </span>
        </div>

      </div>

    </div>

    <!-- =====================
         PAYMENT OVERLAY
    ====================== -->

    <div id="stageOverlay" class="stage-overlay hidden">

      <div class="stage-overlay-content">

        <h1>✔ PAGO APROBADO</h1>

        <p id="paymentText">
          TRANSACCIÓN COMPLETADA
        </p>

      </div>

    </div>

  `

  const grid = container.querySelector(".stage-grid")
  const totalEl = container.querySelector("#totalValue")
  const overlay = container.querySelector("#stageOverlay")
  const scanOverlay = container.querySelector("#scanOverlay")

  /* =========================
     PRODUCTS
  ========================= */

  products.forEach(p => {

    const card = document.createElement("div")

    card.className = "stage-card"
    card.style.setProperty("--hue", p.hue)

    card.innerHTML = `

  <div class="stage-card-left">

    <div class="stage-card-icon">
      ${p.icon}
    </div>

    <div class="stage-card-name">
      ${p.name}
    </div>

  </div>

  <div class="stage-card-price">
    $${p.price.toLocaleString("es-AR")}
  </div>
    `

    card.onclick = () => {

      total = p.price
      selectedProduct = p

      totalEl.textContent =
        `$${total.toLocaleString("es-AR")}`

      blast(card)
    }

    grid.appendChild(card)
  })

  /* =========================
     PAYMENT FLOW
  ========================= */

  container.querySelector("#chargeBtn").onclick = () => {

    if (!selectedProduct) return

    showNarration("Procesando consumo...", 2200)

    scanOverlay.classList.remove("hidden")

    setTimeout(() => {

      scanOverlay.classList.add("hidden")

      demoState.balance -= total
      demoState.lastPurchase = selectedProduct.name

      overlay.classList.remove("hidden")

      container.querySelector("#paymentText").innerHTML = `
        ${selectedProduct.name}<br/>
        -$${total.toLocaleString("es-AR")}
      `

      createParticles(container)

    }, 2400)

    setTimeout(() => {

      overlay.classList.add("hidden")

      navigate("wallet")

    }, 5200)
  }

  return container
}

/* =========================
   CARD FX
========================= */

function blast(el) {

  el.animate(
    [
      { transform: "scale(1)" },
      { transform: "scale(1.08)" },
      { transform: "scale(1)" }
    ],
    {
      duration: 500,
      easing: "ease"
    }
  )
}

/* =========================
   PARTICLES
========================= */

function createParticles(container) {

  for (let i = 0; i < 40; i++) {

    const p = document.createElement("div")

    p.className = "particle"

    p.style.left = Math.random() * 100 + "%"
    p.style.top = Math.random() * 100 + "%"

    container.appendChild(p)

    setTimeout(() => p.remove(), 1800)
  }
}