// Lời chúc ngẫu nhiên
const wishes = [
    "Chúc bạn Giáng Sinh vui vẻ!",
    "Hy vọng bạn có một mùa lễ an lành!",
    "Merry Christmas & Happy New Year!",
    "Chúc mọi điều tốt lành đến với bạn!"
];

function changeMessage() {
    const wishEl = document.getElementById("wish");
    const randomIndex = Math.floor(Math.random() * wishes.length);
    wishEl.textContent = wishes[randomIndex];
}

// Hiệu ứng rơi tuyết
const canvas = document.getElementById("snow");
const ctx = canvas.getContext("2d");

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

let snowflakes = [];

function createSnowflakes() {
    const x = Math.random() * canvas.width;
    const y = Math.random() * canvas.height;
    const radius = Math.random() * 4 + 1;
    const speed = Math.random() * 1 + 0.5;
    snowflakes.push({x, y, radius, speed});
}

function drawSnowflakes() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.fillStyle = "white";
    ctx.beginPath();
    for (let flake of snowflakes) {
        ctx.moveTo(flake.x, flake.y);
        ctx.arc(flake.x, flake.y, flake.radius, 0, Math.PI * 2);
    }
    ctx.fill();
    moveSnowflakes();
}

function moveSnowflakes() {
    for (let flake of snowflakes) {
        flake.y += flake.speed;
        if (flake.y > canvas.height) {
            flake.y = 0;
            flake.x = Math.random() * canvas.width;
        }
    }
}

function animate() {
    drawSnowflakes();
    requestAnimationFrame(animate);
}

for (let i = 0; i < 200; i++) {
    createSnowflakes();
}

animate();

window.addEventListener("resize", () => {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
});