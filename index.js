// Shots Elements
let plusOne = document.querySelector("#Shotsplus1");
let plusTen = document.querySelector("#Shotsplus10");
let plusHundred = document.querySelector("#Shotsplus100");
let resetBtn = document.querySelector("#reset");
let shots = document.getElementById("shots");
//juggling Elements
let juggling = document.getElementById("juggling");
let jugglePlusOne = document.querySelector("#juggleplus1");
let jugglePlusTen = document.querySelector("#juggleplus10");
let jugglePlusHundred = document.querySelector("#juggleplus100");
let jugglePlusThousand = document.querySelector("#juggleplus1000");
let juggleResetBtn = document.querySelector("#jugglereset");
// stamina Elements
let stamina = document.getElementById("stamina");
let staminaPlusOne = document.querySelector("#staminaplus1");
let staminaPlusTen = document.querySelector("#staminaplus10");
let staminaPlusFive = document.querySelector("#staminaplus5");
let staminaResetBtn = document.querySelector("#resetstamina");
// StepOver Elements
let stepover = document.getElementById("stepover");
let stepoverPlusOne = document.querySelector("#stepoverplus1");
let stepoverPlusTen = document.querySelector("#stepoverplus10");
let stepoverPlusHundred = document.querySelector("#stepoverplus100");
let stepoverResetBtn = document.querySelector("#resetstepover");
// Shots
// restore from localStorage (fallback to 0)
let totalShots = parseInt(localStorage.getItem("totalShots"), 10);
shots.innerText = totalShots;

function updateShots(number) {
    totalShots += number;
    shots.innerText = totalShots;
    localStorage.setItem("totalShots", totalShots);
}
// Event Listeners
plusOne.addEventListener("click", function() { updateShots(1); });
plusTen.addEventListener("click", function() { updateShots(10); });
plusHundred.addEventListener("click", function() { updateShots(100); });
resetBtn.addEventListener("click", function() {
    totalShots = 0
    shots.innerText = 0;
    localStorage.setItem('totalShots', 0)
})
// Juggling
let totalJuggling = parseInt(localStorage.getItem("totalJuggling"), 10);
juggling.innerText = totalJuggling;

function updateJuggling(num) {
    totalJuggling += num
    juggling.innerText = totalJuggling
    localStorage.setItem("totalJuggling", totalJuggling)
}
jugglePlusOne.addEventListener("click", function() {updateJuggling(1)})
jugglePlusTen.addEventListener("click", function() {updateJuggling(10)})
jugglePlusHundred.addEventListener("click", function() {updateJuggling(100)})
jugglePlusThousand.addEventListener("click", function() {updateJuggling(1000)})
juggleResetBtn.addEventListener("click", function() {
    totalJuggling = 0
    juggling.innerText = 0;
    localStorage.setItem('totalJuggling', 0)
})
// Stamina
let totalStamina = parseInt(localStorage.getItem("totalStamina"), 10);
stamina.innerText = totalStamina;

function updateStamina(number) {
    totalStamina += number
    stamina.innerText = totalStamina
    localStorage.setItem("totalStamina", totalStamina)
}
staminaPlusOne.addEventListener("click", function() {updateStamina(1)})
staminaPlusTen.addEventListener("click", function() {updateStamina(10)})
staminaPlusFive.addEventListener("click", function() {updateStamina(5)})
staminaResetBtn.addEventListener("click", function() {
    totalStamina = 0
    stamina.innerText = 0;
    localStorage.setItem('totalStamina', 0)
})
// StepOver
let totalStepOver = parseInt(localStorage.getItem("totalStepOver"), 10);
stepover.innerText = totalStepOver;

function updateStepOver(number) {
    totalStepOver += number
    stepover.innerText = totalStepOver
    localStorage.setItem("totalStepOver", totalStepOver)
}
stepoverPlusOne.addEventListener("click", function() {updateStepOver(1)})
stepoverPlusTen.addEventListener("click", function() {updateStepOver(10)})
stepoverPlusHundred.addEventListener("click", function() {updateStepOver(100)})
stepoverResetBtn.addEventListener("click", function() {
    totalStepOver = 0
    stepover.innerText = 0;
    localStorage.setItem('totalStepOver', 0)
})