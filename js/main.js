import { generatePassword } from "./generator.js"
import { calculateStrength } from "./strength.js"
import { estimateCrackTime } from "./cracktime.js"
import { copyToClipboard } from "./utils.js"

const lengthInput = document.querySelector("#length")
const output = document.querySelector("#password")
const strengthBar = document.querySelector("#strength-bar")
const crackText = document.querySelector("#crack-time")

document.querySelector("#generate").onclick = () => {
  const options = {
    upper: upper.checked,
    lower: lower.checked,
    number: numbers.checked,
    symbol: symbols.checked
  }

  const password = generatePassword(+lengthInput.value, options)
  output.value = password

  const strength = calculateStrength(password)
  strengthBar.style.width = `${strength * 20}%`

  crackText.textContent = estimateCrackTime(password)
}

document.querySelector("#copy").onclick = () => {
  copyToClipboard(output.value)
}
