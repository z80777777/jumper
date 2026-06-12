const canvas = document.getElementById("gameCanvas");
const ctx = canvas.getContext("2d");

// Игрок
let player = { x: 50, y: 300, size: 30, dy: 0, gravity: 0.6, jumpForce: -12, grounded: false };
// Препятствие
let obstacle = { x: 800, y: 300, width: 20, height: 30, speed: 5 };
let score = 0;

// Управление
window.addEventListener("keydown", (e) => {
    if ((e.code === "Space" || e.code === "ArrowUp") && player.grounded) {
        player.dy = player.jumpForce;
        player.grounded = false;
    }
});

// Главный игровой цикл (Game Loop)
function update() {
    // Логика игрока
    player.dy += player.gravity;
    player.y += player.dy;

    // Проверка земли
    if (player.y >= 300) {
        player.y = 300;
        player.dy = 0;
        player.grounded = true;
    }

    // Движение препятствия
    obstacle.x -= obstacle.speed;
    if (obstacle.x < -obstacle.width) {
        obstacle.x = 800;
        score++;
        obstacle.speed += 0.5; // Усложнение
    }

    // Проверка столкновения (AABB Collision)
    if (player.x < obstacle.x + obstacle.width &&
        player.x + player.size > obstacle.x &&
        player.y < obstacle.y + obstacle.height &&
        player.y + player.size > obstacle.y) {
        alert(`Игра окончена! Очков: ${score}`);
        score = 0;
        obstacle.x = 800;
        obstacle.speed = 5;
    }

    draw();
    requestAnimationFrame(update);
}

// Отрисовка
function draw() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // Пол
    ctx.fillStyle = "#555";
    ctx.fillRect(0, 330, canvas.width, 70);

    // Игрок
    ctx.fillStyle = "#00ffcc";
    ctx.fillRect(player.x, player.y, player.size, player.size);

    // Препятствие
    ctx.fillStyle = "#ff4444";
    ctx.fillRect(obstacle.x, obstacle.y, obstacle.width, obstacle.height);

    // Счет
    ctx.fillStyle = "#fff";
    ctx.font = "20px sans-serif";
    ctx.fillText(`Счет: ${score}`, 20, 40);
}

// Старт игры
update();