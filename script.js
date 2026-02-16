let currentCount = 0;
let incrementClicks = 0;
let decrementClicks = 0;


const counterDisplay = document.querySelector(".counter-display h1");
const incrementBtn = document.querySelector("#increment-btn");
const decrementBtn = document.querySelector("#decrement-btn");
const resetBtn = document.querySelector("#reset-btn");
const incrementCountDisplay = document.querySelector(".increment-count");
const decrementCountDisplay = document.querySelector(".decrement-count");


function updateDisplay() {
    counterDisplay.textContent = currentCount;
}


incrementBtn.addEventListener("click", function () {
    incrementClicks++;
    incrementCountDisplay.textContent = incrementClicks;
    currentCount++;
    updateDisplay();
});


decrementBtn.addEventListener("click", function () {
    decrementClicks++;
    decrementCountDisplay.textContent = decrementClicks;
    currentCount--;
    updateDisplay();
});


resetBtn.addEventListener("click", function () {
    currentCount = 0;
    incrementClicks = 0;
    decrementClicks = 0;
    updateDisplay();
    incrementCountDisplay.textContent = "0";
    decrementCountDisplay.textContent = "0";
});
