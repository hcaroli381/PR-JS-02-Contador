const incrementoCounter = document.querySelector("#increment");
const decrementoCounter = document.querySelector("#decrement");
const reinicioCounter = document.querySelector("#restart");
const counterText = document.querySelector("#counterText");

let counter = 0;

function updateDisplay() {
    counterText.innerHTML = counter;
};

incrementoCounter.addEventListener('click', function () {
    counter++;
    updateDisplay();
    if (counter > 10) {
        alert("El contador ha superado 10!!");
    }
});