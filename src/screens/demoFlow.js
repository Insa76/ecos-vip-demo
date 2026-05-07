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

  showNarration(
    "Consumo cashless habilitado",
    3000
  )

  function stepFinalWallet() {

  navigate("wallet")

  showNarration(
    "Toda la experiencia en una sola pulsera",
    4500
  )

  /* =========================
     HOLD FINAL SCREEN
  ========================= */

  setTimeout(() => {

    cinematicRestart()

  }, 6500)
}

  /* =========================
     WAIT FULL RENDER
  ========================= */

  setTimeout(() => {

    const waitForCards = setInterval(() => {

      const firstCard =
        document.querySelector(".stage-card")

      if (!firstCard) return

      clearInterval(waitForCards)

      /* =========================
         SHOW EXPERIENCE
      ========================= */

      setTimeout(() => {

        firstCard.click()

      }, 4000)

      /* =========================
         PAY LATER
      ========================= */

      setTimeout(() => {

        showNarration(
          "Pago instantáneo con pulsera",
          2500
        )

      }, 6500)

      setTimeout(() => {

        const payBtn =
          document.querySelector("#chargeBtn")

        if (payBtn)
          payBtn.click()

      }, 9000)

    }, 300)

  }, 1200)

  /* =========================
     FINAL WALLET
  ========================= */

  setTimeout(() => {

    stepFinalWallet()

  }, 17000)
}


function restartDemo() {

  showNarration("Reiniciando experiencia...", 2500)

  setTimeout(() => {
    startDemoFlow()
  }, 2800)
}

function cinematicRestart() {

  const app = document.getElementById("app")

  app.classList.add("demo-fadeout")

  showNarration(
    "Reiniciando experiencia...",
    2500
  )

  setTimeout(() => {

    location.hash = ""

    app.classList.remove("demo-fadeout")

    startDemoFlow()

  }, 3200)
}