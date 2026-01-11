const display = document.getElementById("display");

let timer = null;
let startTime = 0;
let elapesTime = 0;
let isRunnig = false;

function start() {

    if (!isRunnig) {
        startTime = Date.now() - elapesTime;
        timer = setInterval(update, 10);
        isRunnig = true;
    }
}

function stop() {
    clearInterval(timer);
    elapesTime = Date.now() - startTime;
    isRunnig = false;
}

function reset() {
    clearInterval(timer);
    startTime = 0;
    elapesTime = 0;
    isRunnig = false;
    display.textContent = '00:00:00:00';
}

function update() {

    const currentTime = Date.now();

    elapesTime = currentTime - startTime;

    let hours = Math.floor(elapesTime / (1000 * 60 * 60));
    let minutes = Math.floor(elapesTime / (1000 * 60) % 60);
    let seconds = Math.floor(elapesTime / 1000 % 60);
    let milliseconds = Math.floor(elapesTime % 1000 / 10);

    hours = String(hours).padStart(2, 0);
    minutes = String(minutes).padStart(2, 0)
    seconds = String(seconds).padStart(2, 0)
    milliseconds = String(milliseconds).padStart(2, 0)

    display.textContent = `${hours}:${minutes}:${seconds}:${milliseconds}`;

}
