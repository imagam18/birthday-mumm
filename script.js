const canvas = document.getElementById("confetti");
const ctx = canvas.getContext("2d");

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

let confetti = [];
let isRunning = false;

function startCelebration() {
    confetti = [];
    isRunning = true;

    for (let i = 0; i < 300; i++) {
        confetti.push({
            x: Math.random() * canvas.width,
            y: Math.random() * canvas.height - canvas.height,
            size: Math.random() * 8 + 4,
            speed: Math.random() * 3 + 2,
            color: `hsl(${Math.random() * 360},100%,50%)`,
            tilt: Math.random() * 10 - 5
        });
    }

    animate();
}

function animate() {
    if (!isRunning) return;

    ctx.clearRect(0, 0, canvas.width, canvas.height);

    confetti.forEach(c => {
        ctx.fillStyle = c.color;
        ctx.beginPath();
        ctx.rect(c.x, c.y, c.size, c.size);
        ctx.fill();

        c.y += c.speed;
        c.x += Math.sin(c.y * 0.02);

        if (c.y > canvas.height) {
            c.y = -10;
        }
    });

    requestAnimationFrame(animate);
}

window.addEventListener("resize", () => {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
});
