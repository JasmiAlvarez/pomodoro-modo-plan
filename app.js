// ================================
// POMODORO - TEMPORIZADOR
// ================================

// Duraciones de los ciclos
const WORK_TIME = 25 * 60;
const SHORT_BREAK_TIME = 5 * 60;

// Estado inicial
let timeRemaining = WORK_TIME;
let timerInterval = null;
let currentMode = "work";
let pomodoroCount = 0;


// ================================
// ELEMENTOS DEL HTML
// ================================

const minutesElement = document.getElementById("minutes");
const secondsElement = document.getElementById("seconds");

const startButton = document.getElementById("start-button");
const pauseButton = document.getElementById("pause-button");
const resetButton = document.getElementById("reset-button");

const notificationElement =
    document.getElementById("notification");

const modeElement =
    document.getElementById("timer-title");

const pomodoroCountElement =
    document.getElementById("pomodoro-count");

const pomodoroContainer =
    document.querySelector(".pomodoro");


// ================================
// ACTUALIZAR TEMPORIZADOR
// ================================

function updateDisplay() {

    const minutes = Math.floor(timeRemaining / 60);
    const seconds = timeRemaining % 60;

    minutesElement.textContent =
        String(minutes).padStart(2, "0");

    secondsElement.textContent =
        String(seconds).padStart(2, "0");
}


// ================================
// ACTUALIZAR MODO
// ================================

function updateMode() {

    if (currentMode === "work") {

        modeElement.textContent = "Trabajo";

        pomodoroContainer.classList.remove("break-mode");

    } else {

        modeElement.textContent = "Descanso";

        pomodoroContainer.classList.add("break-mode");
    }
}


// ================================
// NOTIFICACIÓN SONORA
// ================================

function playNotificationSound() {

    const AudioContext =
        window.AudioContext ||
        window.webkitAudioContext;

    if (!AudioContext) {
        return;
    }

    const audioContext = new AudioContext();

    const oscillator =
        audioContext.createOscillator();

    const gainNode =
        audioContext.createGain();

    oscillator.type = "sine";

    oscillator.frequency.setValueAtTime(
        800,
        audioContext.currentTime
    );

    gainNode.gain.setValueAtTime(
        0.3,
        audioContext.currentTime
    );

    oscillator.connect(gainNode);

    gainNode.connect(audioContext.destination);

    oscillator.start();

    oscillator.stop(
        audioContext.currentTime + 0.5
    );
}


// ================================
// NOTIFICACIÓN VISUAL
// ================================

function showNotification(message) {

    notificationElement.textContent = message;

    // Cambia el título de la pestaña temporalmente
    const originalTitle = document.title;

    document.title = "⏰ " + message;

    setTimeout(() => {

        document.title = originalTitle;

    }, 3000);
}


// ================================
// CAMBIAR DE CICLO
// ================================

function switchMode() {

    playNotificationSound();

    if (currentMode === "work") {

        // Se completó un Pomodoro
        pomodoroCount++;

        pomodoroCountElement.textContent =
            pomodoroCount;

        // Cambiar a descanso
        currentMode = "break";

        timeRemaining = SHORT_BREAK_TIME;

        showNotification(
            "¡Pomodoro completado! Hora de descansar."
        );

    } else {

        // Terminó el descanso
        currentMode = "work";

        timeRemaining = WORK_TIME;

        showNotification(
            "¡Descanso terminado! Comienza un nuevo Pomodoro."
        );
    }

    updateMode();
    updateDisplay();
}


// ================================
// INICIAR
// ================================

function startTimer() {

    // Evita crear varios intervalos
    if (timerInterval !== null) {
        return;
    }

    notificationElement.textContent =
        currentMode === "work"
            ? "Temporizador de trabajo iniciado."
            : "Temporizador de descanso iniciado.";

    timerInterval = setInterval(() => {

        if (timeRemaining > 0) {

            timeRemaining--;

            updateDisplay();

        } else {

            clearInterval(timerInterval);

            timerInterval = null;

            switchMode();

            // Inicia automáticamente el siguiente ciclo
            startTimer();
        }

    }, 1000);
}


// ================================
// PAUSAR
// ================================

function pauseTimer() {

    if (timerInterval !== null) {

        clearInterval(timerInterval);

        timerInterval = null;

        notificationElement.textContent =
            "Temporizador pausado.";
    }
}


// ================================
// REINICIAR
// ================================

function resetTimer() {

    pauseTimer();

    currentMode = "work";

    timeRemaining = WORK_TIME;

    updateMode();

    updateDisplay();

    notificationElement.textContent =
        "Temporizador reiniciado.";

    document.title = "Pomodoro";
}


// ================================
// EVENTOS DE LOS BOTONES
// ================================

startButton.addEventListener(
    "click",
    startTimer
);

pauseButton.addEventListener(
    "click",
    pauseTimer
);

resetButton.addEventListener(
    "click",
    resetTimer
);


// ================================
// ESTADO INICIAL
// ================================

updateDisplay();

updateMode();

pomodoroCountElement.textContent =
    pomodoroCount;
