import { navigate } from "../router.js"
import { demoState } from "../state.js"

export function Consume() {

  const el = document.createElement("div")
  el.className = "pos-mainstage"

  renderMenu(el)

  return el
}

/* =========================
   STEP 1 — MENU
========================= */

function renderMenu(el) {

  el.innerHTML = `
    <div class="consume-container">

      <h1>Barra VIP</h1>
      <p class="consume-sub">Seleccioná tu bebida</p>

      <div class="consume-grid">

        ${card("🍹", "Trago VIP", 4500)}
        ${card("🍺", "Cerveza", 3000)}
        ${card("💧", "Agua", 1500)}

      </div>

    </div>
  `

  el.querySelectorAll(".consume-card-item").forEach(item => {

    item.onclick = () => {

      const price = Number(item.dataset.price)
      const name = item.dataset.name

      renderConfirm(el, name, price)
    }

  })
}

function card(icon, name, price) {
  return `
    <div class="consume-card-item" data-name="${name}" data-price="${price}">
      <div class="consume-icon">${icon}</div>
      <div class="consume-name">${name}</div>
      <div class="consume-price">$${price}</div>
    </div>
  `
}

  
  
    const products = [
      { name: "IPA GOLD", price: 2000, hue: 40 },
      { name: "PREMIUM COCKTAIL", price: 3000, hue: 280 },
      { name: "SPARKLING WATER", price: 1500, hue: 200 }
    ]
  
    let total = 0
  
    container.innerHTML = `
  
      <div class="laser-bg"></div>
  
      <header class="stage-header">
        <h2>VIP MAINSTAGE BAR</h2>
        <div class="stage-balance">SALDO $12.500</div>
      </header>
  
      <section class="stage-grid"></section>
  
      <footer class="stage-footer">
        <div class="stage-total">
          TOTAL
          <span id="totalValue">$0</span>
        </div>
        <button id="chargeBtn" class="stage-charge">
          COBRAR
        </button>
      </footer>
  
      <div id="stageOverlay" class="stage-overlay hidden">
        <div class="stage-overlay-content">
          <h1>APPROVED</h1>
          <p>TRANSACTION COMPLETED</p>
        </div>
      </div>
    `;
  
    const dashboardBtn = container.querySelector("#goDashboard")
  
  if (dashboardBtn) {
    dashboardBtn.addEventListener("click", (e) => {
      e.stopPropagation()
      navigate("#dashboard")
    })
  }
  
    const grid = container.querySelector(".stage-grid")
    const totalEl = container.querySelector("#totalValue")
    const overlay = container.querySelector("#stageOverlay")
  
    products.forEach(p => {
  
      const card = document.createElement("div")
      card.className = "stage-card"
      card.style.setProperty("--hue", p.hue)
  
      card.innerHTML = `
        <div class="stage-card-name">${p.name}</div>
        <div class="stage-card-price">$${p.price}</div>
      `
  
      card.onclick = () => {
        total += p.price
        totalEl.textContent = `$${total}`
        blast(card)
      }
  
      grid.appendChild(card)
    })
  
    container.querySelector("#chargeBtn").onclick = () => {
  
      overlay.classList.remove("hidden")
      createParticles(container)
  
      setTimeout(() => {
        overlay.classList.add("hidden")
        total = 0
        totalEl.textContent = "$0"
      }, 2000)
    }
  
    return container
  }
  
  /* ============= FX ============= */
  
  function blast(el) {
    el.animate(
      [
        { transform: "scale(1)" },
        { transform: "scale(1.15)" },
        { transform: "scale(1)" }
      ],
      { duration: 300 }
    )
  }