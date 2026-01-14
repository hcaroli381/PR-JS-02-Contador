const incrementoCounter = document.querySelector("#increment");
const decrementoCounter = document.querySelector("#decrement");
const reinicioCounter = document.querySelector("#restart");
const counterText = document.querySelector("#counterText");
const errorDisplay = document.querySelector("#errorCounter");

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

decrementoCounter.addEventListener('click', function () {
    if (counter > 0) {
        counter--;
        updateDisplay();
    } else {
        errorDisplay.innerHTML = "El contador ya es 0";
        setTimeout(function () {
            errorDisplay.innerHTML = ""
        }, 1000);
    }
});

reinicioCounter.addEventListener('click', function () {
    counter = 0;
    updateDisplay();
});