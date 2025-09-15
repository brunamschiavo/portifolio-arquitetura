const hello = document.getElementById("hello")
const message = "Olá, eu sou a Bruna!"
let letterQuantity = 0
function revealLetters(){    
    letterQuantity++
    hello.innerText = message.substring(0, letterQuantity)
    if (letterQuantity >= message.length){
        clearInterval(interval)
    }
}
const interval = setInterval(revealLetters,200)

const scoreElement = document.getElementById("score")
const button = document.getElementById("button")
let score = 0

button.addEventListener("click", ()=> {
    score++
    scoreElement.innerText = score
})  