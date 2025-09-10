console.log("Script loaded successfully.");
console.log("Welcome to the Number Guessing Game! \n You have 3 attempts to guess a number between 1 and 6.");

document.getElementById("startBtn").onclick = function () {
    // Note: ensure DOM elements exist before using them; we reference elements below and guard when needed.
    const gameArea = document.getElementById("gameArea");
    if (gameArea) {
        gameArea.style.display = "block";
        startGame();
    }
}

const MAX_ATTEMPTS = 3;
let attemptsLeft = MAX_ATTEMPTS;
let secret = null;
const feedbackEl = document.getElementById('feedback');
const attemptsEl = document.getElementById('attempts');
const choicesEl = document.getElementById('choices');
const startBtn = document.getElementById('startBtn');
const restartBtn = document.getElementById('restartBtn');
const diceRow = document.getElementById('diceRow');
const bestScoreEl = document.getElementById('bestScore');

function setFeedback(text, tone = 'neutral'){
    if(feedbackEl) {
        feedbackEl.textContent = text;
        // success: blue, error: soft red, neutral: inherit
        feedbackEl.style.color = tone === 'neutral' ? '' : (tone === 'success' ? '#0b69ff' : '#d9534f');
    } else {
        console.log(text);
    }
}

function renderAttempts(){
    if(attemptsEl) attemptsEl.textContent = `Attempts left: ${attemptsLeft}`;
}

function showChoices(){
    choicesEl.innerHTML = '';
    for(let n=1;n<=6;n++){
        const btn = document.createElement('button');
        btn.className = 'choiceBtn';
        btn.type = 'button';
        btn.textContent = n;
        btn.dataset.value = n;
        btn.addEventListener('click', onChoose);
        choicesEl.appendChild(btn);
    }
    choicesEl.hidden = false;
}

function updateDice(rolled){
    // swap the first dice to represent the rolled number (graceful degrade if images missing)
    if(!diceRow) return;
    const img = diceRow.querySelector('img');
    if(!img) return;
    const map = {
        1: 'assets/dice-one-svgrepo-com.svg',
        2: 'assets/dice-two-svgrepo-com.svg',
        3: 'assets/dice-three-svgrepo-com.svg',
        4: 'assets/dice-four-svgrepo-com.svg',
        5: 'assets/dice-five-svgrepo-com.svg',
        6: 'assets/dice-six-svgrepo-com.svg'
    };
    img.src = map[rolled] || img.src;
}

function onChoose(e){
    const val = Number(e.currentTarget.dataset.value);
    e.currentTarget.setAttribute('aria-pressed','true');
    attemptsLeft -= 1;
    renderAttempts();
    updateDice(val);

    if(val === secret){
        setFeedback(`Correct! The number was ${secret}.`, 'success');
        endGame(true);
        return;
    }

    if(attemptsLeft <= 0){
        setFeedback(`Out of attempts — the number was ${secret}.`, 'error');
        endGame(false);
        return;
    }

    const hint = val < secret ? 'higher' : 'lower';
    setFeedback(`Nope — try ${hint}.`,'error');
}

function endGame(won){
    // disable choices
    const btns = choicesEl.querySelectorAll('button');
    btns.forEach(b=>b.disabled = true);
    restartBtn.hidden = false;
    startBtn.hidden = true;
    // on win, show celebration and update best score
    if(won){
        const attemptsUsed = MAX_ATTEMPTS - attemptsLeft;
        updateBestScore(attemptsUsed);
        // add pulse on card
        const card = document.getElementById('gameCard');
        if(card){
            card.classList.add('success-pulse');
            setTimeout(()=>card.classList.remove('success-pulse'), 900);
        }
        launchConfetti();
    }
}

function startGame(){
    attemptsLeft = MAX_ATTEMPTS;
    secret = Math.floor(Math.random()*6) + 1;
    setFeedback('Pick a number from the choices below.');
    renderAttempts();
    showChoices();
    restartBtn.hidden = true;
    startBtn.hidden = true;
}

function resetGame(){
    attemptsLeft = MAX_ATTEMPTS;
    secret = null;
    choicesEl.hidden = true;
    choicesEl.innerHTML = '';
    setFeedback('Press Start to begin.');
    renderAttempts();
    restartBtn.hidden = true;
    startBtn.hidden = false;
    // reset dice to default
    const imgs = diceRow.querySelectorAll('img');
    if(imgs && imgs[0]) imgs[0].src = 'assets/dice-one-svgrepo-com.svg';
}

/* ---------- best score (localStorage) ---------- */
function readBestScore(){
    try{
        const v = localStorage.getItem('ng_best');
        return v ? Number(v) : null;
    }catch(e){return null}
}

function writeBestScore(n){
    try{ localStorage.setItem('ng_best', String(n)); }catch(e){}
}

function updateBestScore(attemptsUsed){
    const current = readBestScore();
    if(current === null || attemptsUsed < current){
        writeBestScore(attemptsUsed);
        if(bestScoreEl) bestScoreEl.textContent = `Best: ${attemptsUsed} attempts`;
    } else {
        if(bestScoreEl) bestScoreEl.textContent = `Best: ${current} attempts`;
    }
}

// initialize best score UI
(function initBest(){
    const b = readBestScore();
    if(bestScoreEl) bestScoreEl.textContent = b ? `Best: ${b}  attempts` : 'Best: —  attempts';
})();

/* ---------- tiny confetti generator ---------- */
function launchConfetti(){
    const container = document.getElementById('confetti');
    if(!container) return;
    const colors = ['#0b69ff','#06b6d4','#ffd166','#ff6b6b','#7c3aed'];
    const count = 28;
    for(let i=0;i<count;i++){
        const piece = document.createElement('div');
        piece.className = 'piece';
        const color = colors[Math.floor(Math.random()*colors.length)];
        piece.style.background = color;
        piece.style.left = `${Math.random()*100}%`;
        piece.style.top = `${-10 - Math.random()*10}%`;
        piece.style.transform = `rotate(${Math.random()*360}deg)`;
        piece.style.opacity = String(0.9 + Math.random()*0.1);
        container.appendChild(piece);

        // animate with JS by setting transform/transition
        const dx = (Math.random()-0.5) * 300;
        const dy = 600 + Math.random()*200;
        const rot = (Math.random()-0.5)*720;
        piece.style.transition = `transform 1400ms cubic-bezier(.2,.8,.2,1), top 1400ms linear, opacity 1200ms linear`;
        requestAnimationFrame(()=>{
            piece.style.transform = `translate(${dx}px, ${dy}px) rotate(${rot}deg)`;
            piece.style.top = `${dy}px`;
            piece.style.opacity = '0';
        });

        // clean up
        setTimeout(()=>{ piece.remove(); }, 1600);
    }
}

startBtn.addEventListener('click', startGame);
restartBtn.addEventListener('click', ()=>{ resetGame(); });

// initialize UI
resetGame();
