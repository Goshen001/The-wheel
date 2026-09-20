const prenom = localStorage.getItem("user_prenom")

const numero = localStorage.getItem("user_tel")

const prize = localStorage.getItem("prize")

console.log(prenom, numero, prize) // DEBUG

document.getElementById("prenom").value = prenom || ""

document.getElementById("airtel").value = numero || ""

document.getElementById("prize").value = prize || ""


// Protection contre les clics multiples

const form = document.querySelector("form")

const submitButton = form.querySelector("button[type='submit']")

form.addEventListener("submit", () => {

    submitButton.disabled = true

    submitButton.innerHTML = "🔄 Envoi en cours..."

})