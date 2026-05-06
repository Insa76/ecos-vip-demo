import { startDemoFlow } from "./demoFlow.js"
import { navigate } from "../router.js"

export function Landing() {

  const el = document.createElement("div")
  el.className = "landing-demo"

  el.innerHTML = `

    <div class="ambient-glow glow-1"></div>
    <div class="ambient-glow glow-2"></div>
    <div class="ambient-glow glow-3"></div>

    <div class="particles">
      ${Array.from({ length: 30 })
        .map(() => `<span class="particle"></span>`)
        .join("")}
    </div>

    <div class="landing-content cinematic-content">

      <h1>ECOS</h1>

      <p>
        SALON CONVENCIONES GALA - 20 DE OCTUBRE, 2024
      </p>

      <p>
        VIP ACCESS EXPERIENCE
      </p>

      <button id="startDemo" class="primary-btn">
        Iniciar experiencia
      </button>

      <span class="demo-sub">
        Demo interactiva de pulsera inteligente
      </span>

    </div>
  `

  el.querySelector("#startDemo").onclick = () => {
    startDemoFlow()
  }

  return el
}