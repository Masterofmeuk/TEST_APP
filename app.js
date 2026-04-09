const counterDisplay = document.getElementById("counter");
const incrementButton = document.getElementById("increment");

let count = 0;

incrementButton.addEventListener("click", () => {
    count++;
    counterDisplay.textContent = count;
});
