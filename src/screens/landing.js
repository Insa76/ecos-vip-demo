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
  ${Array.from({ length: 40 })
    .map(() => {

      const left = Math.random() * 100
      const delay = Math.random() * 10
      const duration = 10 + Math.random() * 10
      const size = 2 + Math.random() * 5

      return `
        <span
          class="particle"
          style="
            left:${left}%;
            animation-delay:${delay}s;
            animation-duration:${duration}s;
            width:${size}px;
            height:${size}px;
          "
        ></span>
      `
    })
    .join("")}
</div>

    <div class="landing-content cinematic-content">

      <h1>ECOS</h1>

      <p>
        SALON CONVENCIONES GALA - 20 DE OCTUBRE, 2026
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