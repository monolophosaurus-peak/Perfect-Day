let choices = {
    morning: null,
    food: null
};

const gameDiv = document.getElementById("game");

function render(html) {
    gameDiv.innerHTML = html;
}

function startScreen() {
    render(`
        <p>Whats your idea of a perfect day?</p>
        <button onclick="beginMorning()">Start</button>
    `);
}

function beginMorning() {
    render(`
        <h2>Morning</h2>
        <p>How do you start your day?</p>
        <button onclick="pickMorning('run')">Go for a run</button>
        <button onclick="pickMorning('sleep')">Sleep in</button>
    `);
}

function pickMorning(choice) {
    choices.morning = choice;
    beginFood();
}

function beginFood() {
    const intro = choices.morning === "run"
        ? "You feel energized after your run."
        : "You feel well rested from sleeping in.";

    render(`
        <h2>Afternoon</h2>
        <p>${intro}</p>
        <p>What do you want to eat?</p>
        <button onclick="pickFood('icecream')">Ice cream</button>
        <button onclick="pickFood('cake')">Cake</button>
    `);
}

function pickFood(choice) {
    choices.food = choice;
    askRewind();
}

function askRewind() {
    render(`
        <h2>One last thing.</h2>
        <p>How do you choose to rewind?</p>
        <button onclick="pickRewind('alone')">Relax alone</button>
        <button onclick="pickRewind('friends')">Hangout with friends</button>
    `);
}

function pickRewind(choice) {
    if (choice === "alone") {
        jumpscare();
    } else {
        friendsTwist();
    }
}

function jumpscare() {
    document.body.classList.add("glitchFlash");

    // full screen takeover instead of just the card
    document.body.insertAdjacentHTML("beforeend", `
        <div id="jumpscareOverlay">
            <h1 class="glitch big">YOU ARE NEVER ALONE</h1>
        </div>
    `);

    setTimeout(() => {
        document.body.classList.remove("glitchFlash");
        document.getElementById("jumpscareOverlay").remove();
        render(`
            <p>...you open your eyes.</p>
            <button onclick="resetGame()">Get up</button>
        `);
    }, 1200);
}

function friendsTwist() {
    render(`
        <p class="flashLine">you have no friends.</p>
    `);

    setTimeout(() => {
        render(`
            <p>try again. :)</p>
            <button onclick="resetGame()">Get up</button>
        `);
    }, 1400);
}

function resetGame() {
    choices = { morning: null, food: null };
    startScreen();
}

startScreen();