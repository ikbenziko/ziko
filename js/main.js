// ----------------------------
// FLOATING HEARTS FUNCTION
// ----------------------------
function createHearts(containerId, count = 20) {
    const container = document.getElementById(containerId);
    if (!container) return;
    for (let i = 0; i < count; i++) {
        const heart = document.createElement('div');
        heart.className = 'heart';
        heart.style.left = Math.random() * 100 + 'vw';
        heart.style.animationDuration = 3 + Math.random() * 5 + 's';
        heart.style.fontSize = (10 + Math.random() * 20) + 'px';
        heart.innerText = '❤️';
        container.appendChild(heart);
    }
}
createHearts('floating-hearts', 30);
createHearts('floating-hearts-love', 25);

// ----------------------------
// MINI GAME: CONNECT 4
// ----------------------------
const startBtn = document.getElementById('start-game-btn');
const gameScreen = document.getElementById('game-screen');
const loadingScreen = document.getElementById('loading-screen');
const proposalScreen = document.getElementById('proposal-screen');

startBtn.addEventListener('click', () => {
    runConnect4Game();
});

function runConnect4Game() {
    const canvas = document.getElementById('connect4');
    const ctx = canvas.getContext('2d');
    const COLS = 7, ROWS = 6;
    const SIZE = 60;
    canvas.width = COLS * SIZE;
    canvas.height = ROWS * SIZE;
    let board = Array.from({ length: ROWS }, () => Array(COLS).fill(null));
    let current = 'bordeaux';
    let animating = false; // prevents multiple coin drops
    let winner = null;

    drawBoard();

    canvas.addEventListener('click', (e) => {
        if (animating || winner) return; // ignore clicks if animating or game over
        const col = Math.floor(e.offsetX / SIZE);
        for (let r = ROWS - 1; r >= 0; r--) {
            if (!board[r][col]) {
                board[r][col] = current;
                animating = true;
                slideDownCoin(r, col, current, () => {
                    animating = false;
                    if (checkWin(r, col, current)) {
                        winner = current;
                        showWinner(winner);
                        setTimeout(() => {
                            startLoadingScreen();
                        }, 1500);
                    } else {
                        current = current === 'bordeaux' ? 'olive' : 'bordeaux';
                    }
                });
                break;
            }
        }
    });

    function drawBoard() {
        ctx.fillStyle = '#111';
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        for (let r = 0; r < ROWS; r++) {
            for (let c = 0; c < COLS; c++) {
                ctx.fillStyle = '#222';
                ctx.beginPath();
                ctx.arc(c * SIZE + SIZE / 2, r * SIZE + SIZE / 2, SIZE / 2 - 5, 0, 2 * Math.PI);
                ctx.fill();
                if (board[r][c]) {
                    ctx.fillStyle = board[r][c] === 'bordeaux' ? '#800020' : '#556b2f';
                    ctx.beginPath();
                    ctx.arc(c * SIZE + SIZE / 2, r * SIZE + SIZE / 2, SIZE / 2 - 10, 0, 2 * Math.PI);
                    ctx.fill();
                }
            }
        }
    }

    function slideDownCoin(r, c, color, callback) {
        const coinColor = color === 'bordeaux' ? '#800020' : '#556b2f';
        let y = 0;
        const targetY = r * SIZE + SIZE / 2;
        function animate() {
            drawBoard();
            ctx.fillStyle = coinColor;
            ctx.beginPath();
            ctx.arc(c * SIZE + SIZE / 2, y, SIZE / 2 - 10, 0, 2 * Math.PI);
            ctx.fill();
            if (y < targetY) {
                y += 10;
                requestAnimationFrame(animate);
            } else {
                y = targetY;
                drawBoard();
                if (callback) callback();
            }
        }
        animate();
    }

    function checkWin(r, c, color) {
        const dirs = [[0,1],[1,0],[1,1],[1,-1]];
        for (let [dr,dc] of dirs) {
            let count = 1;
            for (let sign of [1,-1]) {
                let nr = r + dr*sign;
                let nc = c + dc*sign;
                while(nr>=0 && nr<ROWS && nc>=0 && nc<COLS && board[nr][nc]===color) {
                    count++;
                    nr += dr*sign;
                    nc += dc*sign;
                }
            }
            if(count>=4) return true;
        }
        return false;
    }

    function showWinner(winner) {
        ctx.fillStyle = '#fff';
        ctx.font = '30px Arial';
        ctx.textAlign = 'center';
        const text = winner === 'bordeaux' ? 'Team Bordeaux ❤️ wins!' : 'Team Olive 💚 wins!';
        ctx.fillText(text, canvas.width/2, canvas.height/2);
    }
}

// ----------------------------
// LOADING SCREEN
// ----------------------------
function startLoadingScreen() {
    gameScreen.classList.add('hidden');
    loadingScreen.classList.remove('hidden');
    const terminal = document.getElementById('terminal-text');
    terminal.innerText = '';
    const lines = [
        "Initializing feelings...",
        "Compiling memories...",
        "Checking compatibility...",
        "Connection established ❤️",
        "Launching important question..."
    ];
    let index = 0;

    function showLine() {
        if (index < lines.length) {
            terminal.innerText += lines[index] + '\n';
            index++;
            setTimeout(showLine, 1000);
        } else {
            setTimeout(() => {
                loadingScreen.classList.add('hidden');
                proposalScreen.classList.remove('hidden');
            }, 1000);
        }
    }
    showLine();
}

// ----------------------------
// PROPOSAL BUTTONS
// ----------------------------
const yesBtn = document.getElementById('yes-btn');
const noBtn = document.getElementById('no-btn');
const resultDiv = document.getElementById('proposal-result');

if (noBtn) {
    noBtn.addEventListener('mousemove', (e) => {
        const rect = proposalScreen.getBoundingClientRect();
        const x = e.clientX / rect.width;
        const y = e.clientY / rect.height;
        noBtn.style.transform = `translate(${(Math.random()-0.5)*200}px, ${(Math.random()-0.5)*200}px)`;
    });
}

if (yesBtn) {
    yesBtn.addEventListener('click', () => {
        startConfetti();
        resultDiv.innerText = "Relationship status: ACCEPTED ❤️";
        setTimeout(() => {
            window.location.href = 'love.html';
        }, 2000);
    });
}

// ----------------------------
// CONFETTI ANIMATION
// ----------------------------
function startConfetti() {
    const canvas = document.getElementById('confetti');
    if (!canvas) return;
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    const ctx = canvas.getContext('2d');
    const confettis = [];

    for(let i=0;i<150;i++){
        confettis.push({
            x: Math.random()*canvas.width,
            y: Math.random()*canvas.height - canvas.height,
            r: Math.random()*6+4,
            d: Math.random()*10+5,
            color: `hsl(${Math.random()*360}, 100%, 50%)`,
            tilt: Math.random()*10-10,
            tiltAngleIncremental: Math.random()*0.07+0.05,
            tiltAngle: 0
        });
    }

    function draw() {
        ctx.clearRect(0,0,canvas.width,canvas.height);
        confettis.forEach(c=>{
            ctx.beginPath();
            ctx.lineWidth = c.r/2;
            ctx.strokeStyle = c.color;
            ctx.moveTo(c.x+c.tilt+c.r/4, c.y);
            ctx.lineTo(c.x+c.tilt, c.y+c.tilt+c.r/4);
            ctx.stroke();
        });
        update();
        requestAnimationFrame(draw);
    }

    function update() {
        confettis.forEach(c=>{
            c.tiltAngle += c.tiltAngleIncremental;
            c.y += (Math.cos(c.d)+3+c.r/2)/2;
            c.tilt = Math.sin(c.tiltAngle)*15;
            if(c.y > canvas.height){
                c.y = -10;
                c.x = Math.random()*canvas.width;
            }
        });
    }

    draw();
}