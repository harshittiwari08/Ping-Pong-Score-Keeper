const p1 = {
    score: 0,
    button: document.querySelector('#p1button'),
    display: document.querySelector('#p1Display')
}
const p2 = {
    score: 0,
    button: document.querySelector('#p2button'),
    display: document.querySelector('#p2Display')
}

const resetButton = document.querySelector('#reset');
const wScoreSelect = document.querySelector('#playto');

let p1score = 0;
let p2score = 0;
let wScore = 5;
let isGO = false;

wScoreSelect.addEventListener('change', function () {
    wScore = parseInt(this.value);
    reset();
})

function updateScores(player, opponent) {
    if (!isGO) {
        player.score += 1;
        if (player.score === wScore) {
            isGO = true;
            player.display.classList.add('has-text-success');
            opponent.display.classList.add('has-text-danger');
            player.button.disabled = true;
            opponent.button.disabled = true;
        }
        player.display.textContent = player.score;
    }
}

p1.button.addEventListener('click', function () {
    updateScores(p1, p2);
})
p2.button.addEventListener('click', function () {
    updateScores(p2, p1);
})
resetButton.addEventListener('click', function () {
    reset();
})
function reset() {
    isGO = false;
    for (let p of [p1, p2]) {
        p.score = 0;
        p.display.textContent = 0;
        p.display.classList.remove('has-text-success', 'has-text-danger');
        p.button.disabled = false;
    }
}