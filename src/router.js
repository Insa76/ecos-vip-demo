import { Landing } from "./screens/landing.js"
import { Ticket } from "./screens/ticket.js"
import { Wallet } from "./screens/wallet.js"
import { Validator } from "./screens/validator.js"
import { Consume } from "./screens/consume1.js"

const routes = {
  "": Landing,
  "ticket": Ticket,
  "wallet": Wallet,
  "validator": Validator,
  "consume": Consume
}

export function renderRoute() {

  const root = document.getElementById("app")

  const hash = location.hash.replace("#", "")

  const screen = routes[hash] || routes[""]

  /* =========================
     CINEMATIC OUT
  ========================= */

  root.classList.add("screen-out")

  setTimeout(() => {

    root.innerHTML = ""

    const view = screen()

    root.appendChild(view)

    /* =========================
       CINEMATIC IN
    ========================= */

    root.classList.remove("screen-out")

    root.classList.add("screen-in")

    setTimeout(() => {
      root.classList.remove("screen-in")
    }, 700)

  }, 700)
}

export function navigate(route) {
  location.hash = route
  renderRoute() // 🔥 FORZAMOS render
}

export function initRouter() {
  renderRoute()
}