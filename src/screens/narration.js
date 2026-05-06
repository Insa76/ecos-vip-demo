export function showNarration(text, duration = 1800) {

  const existing = document.querySelector(".narration-overlay")

  if (existing) existing.remove()

  const overlay = document.createElement("div")

  overlay.className = "narration-overlay"

  overlay.innerHTML = `
    <div class="narration-text">
      ${text}
    </div>
  `

  document.body.appendChild(overlay)

  setTimeout(() => {
    overlay.classList.add("hide")
  }, duration - 400)

  setTimeout(() => {
    overlay.remove()
  }, duration)
}