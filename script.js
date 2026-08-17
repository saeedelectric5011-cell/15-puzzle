/* =========================================
   🧩 15 PUZZLE GAME
   20 LEVELS
   SATISFYING SOUND EDITION 🔊
========================================= */


/* =========================================
   GAME VARIABLES
========================================= */

let board = [];
let emptyIndex = 15;

let moves = 0;
let seconds = 0;

let timerInterval = null;
let gameStarted = false;

let soundEnabled = true;

let currentLevel = 1;

const TOTAL_LEVELS = 20;

let audioContext = null;


/* =========================================
   🔊 AUDIO SYSTEM
========================================= */

function initAudio() {

    if (!audioContext) {

        audioContext = new (
            window.AudioContext ||
            window.webkitAudioContext
        )();
    }

    if (audioContext.state === "suspended") {

        audioContext.resume();
    }
}


/* =========================================
   🧩 SATISFYING MOVE SOUND
========================================= */

function playMoveSound() {

    if (!soundEnabled) return;

    initAudio();

    const now = audioContext.currentTime;


    /* MAIN CLICK */

    const osc1 =
        audioContext.createOscillator();

    const gain1 =
        audioContext.createGain();

    osc1.connect(gain1);
    gain1.connect(audioContext.destination);

    osc1.type = "sine";

    osc1.frequency.setValueAtTime(
        620,
        now
    );

    osc1.frequency.exponentialRampToValueAtTime(
        360,
        now + 0.09
    );

    gain1.gain.setValueAtTime(
        0.001,
        now
    );

    gain1.gain.exponentialRampToValueAtTime(
        0.22,
        now + 0.008
    );

    gain1.gain.exponentialRampToValueAtTime(
        0.001,
        now + 0.11
    );

    osc1.start(now);

    osc1.stop(now + 0.12);


    /* SOFT DING */

    const osc2 =
        audioContext.createOscillator();

    const gain2 =
        audioContext.createGain();

    osc2.connect(gain2);
    gain2.connect(audioContext.destination);

    osc2.type = "triangle";

    osc2.frequency.setValueAtTime(
        880,
        now + 0.025
    );

    gain2.gain.setValueAtTime(
        0.001,
        now + 0.025
    );

    gain2.gain.exponentialRampToValueAtTime(
        0.09,
        now + 0.035
    );

    gain2.gain.exponentialRampToValueAtTime(
        0.001,
        now + 0.15
    );

    osc2.start(now + 0.025);

    osc2.stop(now + 0.16);
}


/* =========================================
   ❌ WRONG MOVE SOUND
========================================= */

function playWrongSound() {

    if (!soundEnabled) return;

    initAudio();

    const now = audioContext.currentTime;

    const oscillator =
        audioContext.createOscillator();

    const gain =
        audioContext.createGain();

    oscillator.connect(gain);
    gain.connect(audioContext.destination);

    oscillator.type = "square";

    oscillator.frequency.setValueAtTime(
        180,
        now
    );

    oscillator.frequency.exponentialRampToValueAtTime(
        120,
        now + 0.12
    );

    gain.gain.setValueAtTime(
        0.001,
        now
    );

    gain.gain.exponentialRampToValueAtTime(
        0.10,
        now + 0.01
    );

    gain.gain.exponentialRampToValueAtTime(
        0.001,
        now + 0.13
    );

    oscillator.start(now);

    oscillator.stop(now + 0.14);
}


/* =========================================
   🔘 BUTTON SOUND
========================================= */

function playButtonSound() {

    if (!soundEnabled) return;

    initAudio();

    const now = audioContext.currentTime;

    const oscillator =
        audioContext.createOscillator();

    const gain =
        audioContext.createGain();

    oscillator.connect(gain);
    gain.connect(audioContext.destination);

    oscillator.type = "sine";

    oscillator.frequency.setValueAtTime(
        520,
        now
    );

    oscillator.frequency.exponentialRampToValueAtTime(
        700,
        now + 0.08
    );

    gain.gain.setValueAtTime(
        0.001,
        now
    );

    gain.gain.exponentialRampToValueAtTime(
        0.16,
        now + 0.01
    );

    gain.gain.exponentialRampToValueAtTime(
        0.001,
        now + 0.09
    );

    oscillator.start(now);

    oscillator.stop(now + 0.1);
}


/* =========================================
   ⭐ NEXT LEVEL SOUND
========================================= */

function playLevelSound() {

    if (!soundEnabled) return;

    initAudio();

    const notes = [
        523,
        659,
        784
    ];

    notes.forEach((frequency, index) => {

        setTimeout(() => {

            const now =
                audioContext.currentTime;

            const oscillator =
                audioContext.createOscillator();

            const gain =
                audioContext.createGain();

            oscillator.connect(gain);
            gain.connect(
                audioContext.destination
            );

            oscillator.type = "triangle";

            oscillator.frequency.value =
                frequency;

            gain.gain.setValueAtTime(
                0.001,
                now
            );

            gain.gain.exponentialRampToValueAtTime(
                0.16,
                now + 0.01
            );

            gain.gain.exponentialRampToValueAtTime(
                0.001,
                now + 0.20
            );

            oscillator.start(now);

            oscillator.stop(now + 0.21);

        }, index * 100);

    });
}


/* =========================================
   🏆 WIN SOUND
========================================= */

function playWinSound() {

    if (!soundEnabled) return;

    initAudio();

    const notes = [
        523,
        659,
        784,
        1046,
        1318
    ];

    notes.forEach((frequency, index) => {

        setTimeout(() => {

            const now =
                audioContext.currentTime;

            const oscillator =
                audioContext.createOscillator();

            const gain =
                audioContext.createGain();

            oscillator.connect(gain);
            gain.connect(
                audioContext.destination
            );

            oscillator.type = "sine";

            oscillator.frequency.value =
                frequency;

            gain.gain.setValueAtTime(
                0.001,
                now
            );

            gain.gain.exponentialRampToValueAtTime(
                0.22,
                now + 0.01
            );

            gain.gain.exponentialRampToValueAtTime(
                0.001,
                now + 0.30
            );

            oscillator.start(now);

            oscillator.stop(now + 0.31);

        }, index * 130);

    });
}


/* =========================================
   🔊 SOUND TOGGLE
========================================= */

function toggleSound() {

    soundEnabled = !soundEnabled;

    const button =
        document.getElementById("soundBtn");

    button.textContent =
        soundEnabled ? "🔊" : "🔇";

    if (soundEnabled) {

        playButtonSound();
    }
}


/* =========================================
   ▶ START GAME
========================================= */

function startGame() {

    initAudio();

    playButtonSound();

    currentLevel = 1;

    document
        .getElementById("startScreen")
        .classList.add("hidden");

    document
        .getElementById("completeScreen")
        .classList.add("hidden");

    document
        .getElementById("gameScreen")
        .classList.remove("hidden");

    startLevel();
}


/* =========================================
   🎯 START LEVEL
========================================= */

function startLevel() {

    stopTimer();

    moves = 0;
    seconds = 0;
    gameStarted = false;

    updateStats();

    document.getElementById("level").textContent =
        currentLevel;

    updateDifficultyMessage();

    createPuzzle();


    /*
       Difficulty increases with levels.
    */

    const shuffleMoves =
        getShuffleAmount(currentLevel);

    shufflePuzzle(shuffleMoves);


    /*
       IMPORTANT:
       Render AFTER shuffle.
    */

    renderBoard();
}


/* =========================================
   🎯 DIFFICULTY
========================================= */

function getShuffleAmount(level) {

    /* EASY */

    if (level <= 5) {

        return 15 + (level * 4);
    }


    /* MEDIUM */

    if (level <= 10) {

        return 40 + ((level - 5) * 6);
    }


    /* HARD */

    if (level <= 15) {

        return 75 + ((level - 10) * 8);
    }


    /* VERY HARD */

    return 115 + ((level - 15) * 10);
}


/* =========================================
   📢 DIFFICULTY MESSAGE
========================================= */

function updateDifficultyMessage() {

    let text;


    if (currentLevel <= 5) {

        text =
            "🟢 Easy Level — Take your time!";

    }

    else if (currentLevel <= 10) {

        text =
            "🟡 Medium Level — Getting harder!";

    }

    else if (currentLevel <= 15) {

        text =
            "🟠 Hard Level — Think carefully!";

    }

    else {

        text =
            "🔴 Very Hard — Can you beat it? 😈";
    }


    document.getElementById("message").textContent =
        text;
}


/* =========================================
   CREATE PUZZLE
========================================= */

function createPuzzle() {

    board = [];

    for (let i = 1; i <= 15; i++) {

        board.push(i);
    }

    board.push(0);

    emptyIndex = 15;
}


/* =========================================
   🔀 SHUFFLE PUZZLE
========================================= */

function shufflePuzzle(times) {

    let previousEmpty = -1;


    for (let i = 0; i < times; i++) {

        let possibleMoves =
            getPossibleMoves(emptyIndex);


        /*
           Don't immediately undo
           the previous shuffle move.
        */

        if (possibleMoves.length > 1) {

            possibleMoves =
                possibleMoves.filter(
                    index =>
                        index !== previousEmpty
                );
        }


        const randomIndex =
            possibleMoves[
                Math.floor(
                    Math.random() *
                    possibleMoves.length
                )
            ];


        previousEmpty =
            emptyIndex;


        swapTiles(
            randomIndex,
            emptyIndex
        );


        emptyIndex =
            randomIndex;
    }


    /*
       Make sure it isn't solved.
    */

    if (isSolved()) {

        shufflePuzzle(15);

    }


    moves = 0;
    seconds = 0;

    updateStats();
}


/* =========================================
   POSSIBLE MOVES
========================================= */

function getPossibleMoves(index) {

    const possible = [];

    const row =
        Math.floor(index / 4);

    const col =
        index % 4;


    if (row > 0) {

        possible.push(index - 4);
    }


    if (row < 3) {

        possible.push(index + 4);
    }


    if (col > 0) {

        possible.push(index - 1);
    }


    if (col < 3) {

        possible.push(index + 1);
    }


    return possible;
}


/* =========================================
   🎨 RENDER BOARD
========================================= */

function renderBoard() {

    const boardElement =
        document.getElementById("board");

    boardElement.innerHTML = "";


    board.forEach((number, index) => {

        const tile =
            document.createElement("div");

        tile.className = "tile";


        if (number === 0) {

            tile.classList.add("empty");

        }

        else {

            tile.textContent = number;

            tile.addEventListener(
                "click",
                () => moveTile(index)
            );
        }


        boardElement.appendChild(tile);
    });
}


/* =========================================
   🧩 MOVE TILE
========================================= */

function moveTile(index) {

    const possibleMoves =
        getPossibleMoves(emptyIndex);


    /*
       ❌ INVALID MOVE
    */

    if (!possibleMoves.includes(index)) {

        playWrongSound();

        document.getElementById("message").textContent =
            "❌ You can't move this block!";

        return;
    }


    /*
       First move starts timer.
    */

    if (!gameStarted) {

        gameStarted = true;

        startTimer();
    }


    /*
       MOVE
    */

    swapTiles(
        index,
        emptyIndex
    );


    emptyIndex =
        index;


    moves++;


    /*
       🔊 SATISFYING SOUND
    */

    playMoveSound();


    updateStats();

    renderBoard();


    /*
       CHECK WIN
    */

    if (isSolved()) {

        levelComplete();

    }

    else {

        document.getElementById("message").textContent =
            "Keep going! 💪";
    }
}


/* =========================================
   SWAP
========================================= */

function swapTiles(index1, index2) {

    const temp =
        board[index1];

    board[index1] =
        board[index2];

    board[index2] =
        temp;
}


/* =========================================
   CHECK SOLVED
========================================= */

function isSolved() {

    for (let i = 0; i < 15; i++) {

        if (board[i] !== i + 1) {

            return false;
        }
    }

    return board[15] === 0;
}


/* =========================================
   ⏱️ TIMER
========================================= */

function startTimer() {

    stopTimer();

    timerInterval =
        setInterval(() => {

            seconds++;

            updateTimer();

        }, 1000);
}


function stopTimer() {

    if (timerInterval) {

        clearInterval(timerInterval);

        timerInterval = null;
    }
}


function updateTimer() {

    const minutes =
        Math.floor(seconds / 60);

    const secs =
        seconds % 60;


    document.getElementById("timer").textContent =
        String(minutes).padStart(2, "0")
        + ":"
        + String(secs).padStart(2, "0");
}


/* =========================================
   📊 STATS
========================================= */

function updateStats() {

    document.getElementById("moves").textContent =
        moves;

    updateTimer();

    updateBest();
}


/* =========================================
   🏆 BEST TIME
========================================= */

function getBest() {

    return localStorage.getItem(
        "15PuzzleBestLevel" +
        currentLevel
    );
}


function updateBest() {

    const best =
        getBest();


    document.getElementById("best").textContent =
        best
            ? formatTime(Number(best))
            : "--";
}


function saveBest() {

    const oldBest =
        getBest();


    if (
        !oldBest ||
        seconds < Number(oldBest)
    ) {

        localStorage.setItem(
            "15PuzzleBestLevel" +
            currentLevel,
            seconds
        );

        return true;
    }


    return false;
}


/* =========================================
   🏆 LEVEL COMPLETE
========================================= */

function levelComplete() {

    stopTimer();

    gameStarted = false;

    const newBest =
        saveBest();


    playWinSound();


    setTimeout(() => {

        document
            .getElementById("gameScreen")
            .classList.add("hidden");


        document
            .getElementById("completeScreen")
            .classList.remove("hidden");


        document.getElementById("finalTime").textContent =
            formatTime(seconds);


        document.getElementById("finalMoves").textContent =
            moves;


        if (
            currentLevel >= TOTAL_LEVELS
        ) {

            document.getElementById("completeText").textContent =
                "🎉 Congratulations! You completed all 20 levels!";


            document.getElementById("nextButton").textContent =
                "🏆 You Won!";


            document.getElementById("nextButton").onclick =
                () => goHome();

        }

        else {

            if (newBest) {

                document.getElementById("completeText").textContent =
                    "🔥 New Best Time!";

            }

            else {

                document.getElementById("completeText").textContent =
                    "Excellent! Level Complete 🎉";
            }


            document.getElementById("nextButton").textContent =
                "➡️ Next Level";


            document.getElementById("nextButton").onclick =
                nextLevel;
        }

    }, 600);
}


/* =========================================
   FORMAT TIME
========================================= */

function formatTime(totalSeconds) {

    const minutes =
        Math.floor(totalSeconds / 60);

    const seconds =
        totalSeconds % 60;


    return (
        String(minutes).padStart(2, "0")
        + ":"
        + String(seconds).padStart(2, "0")
    );
}


/* =========================================
   ➡️ NEXT LEVEL
========================================= */

function nextLevel() {

    if (
        currentLevel >= TOTAL_LEVELS
    ) {

        goHome();

        return;
    }


    currentLevel++;


    document
        .getElementById("completeScreen")
        .classList.add("hidden");


    document
        .getElementById("gameScreen")
        .classList.remove("hidden");


    playLevelSound();


    startLevel();
}


/* =========================================
   🔀 NEW GAME
========================================= */

function newGame() {

    playButtonSound();

    startLevel();
}


/* =========================================
   🔄 RESTART LEVEL
========================================= */

function restartLevel() {

    playButtonSound();

    startLevel();
}


/* =========================================
   🏠 HOME
========================================= */

function goHome() {

    stopTimer();

    gameStarted = false;


    document
        .getElementById("gameScreen")
        .classList.add("hidden");


    document
        .getElementById("completeScreen")
        .classList.add("hidden");


    document
        .getElementById("startScreen")
        .classList.remove("hidden");
}


/* =========================================
   🌙 DARK MODE
========================================= */

function toggleDarkMode() {

    document.body.classList.toggle("dark");


    const isDark =
        document.body.classList.contains("dark");


    localStorage.setItem(
        "15PuzzleDarkMode",
        isDark
    );


    playButtonSound();
}


/* =========================================
   LOAD DARK MODE
========================================= */

function loadDarkMode() {

    const dark =
        localStorage.getItem(
            "15PuzzleDarkMode"
        );


    if (dark === "true") {

        document.body.classList.add("dark");
    }
}


loadDarkMode();