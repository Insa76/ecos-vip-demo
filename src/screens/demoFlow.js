import { navigate } from "../router.js"
import { demoState } from "../state.js"
import { showNarration } from "./narration.js"

export function startDemoFlow() {

  console.log("DEMO START")

  // reset estado
  demoState.inside = false
  demoState.balance = 18500
  demoState.lastPurchase = null

  stepLanding()
}

/* =========================
   STEPS
========================= */

function stepLanding() {

  navigate("")

  showNarration("Bienvenido a ECOS VIP Experience")

  setTimeout(stepTicket, 4000)
}

function stepTicket() {

  navigate("ticket")

  showNarration("Activando pulsera digital")

  setTimeout(stepWallet, 4000)
}

function stepWallet() {

  navigate("wallet")

  showNarration("Pulsera vinculada correctamente")

  setTimeout(stepAccess, 4000)
}

function stepAccess() {

  navigate("validator")

  showNarration("Accediendo al evento...")

  setTimeout(() => {
    demoState.inside = true
  }, 800)

  setTimeout(stepWalletInside, 4000)
}

function stepWalletInside() {
  navigate("wallet")
  setTimeout(stepConsume, 4000)
}

function stepConsume() {

  navigate("consume")

  showNarration("Consumo cashless habilitado")

  setTimeout(() => {
    simulatePurchase()
  }, 3000)
}

function simulatePurchase() {

  const price = 4500
  const name = "Trago VIP"

  demoState.balance -= price
  demoState.lastPurchase = name

  showNarration("Procesando pago...")
  showFakePayment()

  setTimeout(stepFinalWallet, 4000)
}

function showFakePayment() {

  const el = document.getElementById("app")

  el.innerHTML = `
    <div class="payment-success">
      <h1>✔ PAGO REALIZADO</h1>
      <p>Trago VIP</p>
    </div>
  `
}

function stepFinalWallet() {

  navigate("wallet")

  showNarration("Toda la experiencia en una sola pulsera", 4000)

  setTimeout(() => {
    restartDemo()
  }, 5000)
}

function restartDemo() {

  showNarration("Reiniciando experiencia...", 2500)

  setTimeout(() => {
    startDemoFlow()
  }, 2800)
}