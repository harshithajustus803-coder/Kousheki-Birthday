
// Magical star background
const stars = document.createElement("div");
stars.className = "stars";
document.body.appendChild(stars);

for (let i = 0; i < 100; i++) {
    const star = document.createElement("span");
    star.className = "star";

    star.style.left = Math.random() * 100 + "%";
    star.style.top = Math.random() * 100 + "%";
    star.style.animationDelay = Math.random() * 4 + "s";

    stars.appendChild(star);
}

// Surprise button
document.getElementById("openBtn").addEventListener("click", () => {
    document.body.innerHTML = `
        <div class="surprise">
            <div class="sparkle">✦ ✧ ✦</div>
            <p class="small-text">A SPECIAL DAY FOR A SPECIAL PERSON</p>
            <h1>Happy Birthday</h1>
            <h2>Kousheki Bose 💜</h2>
            <p class="subtitle">
                Today is all about you.<br>
                A little world, filled with memories,<br>
                laughter and love.
            </p>
            <div class="sparkle">✨ 🎂 ✨</div>
            <p class="footer">Your special surprise is just beginning...</p>
        </div>
    `;

    document.body.style.overflow = "auto";
    document.body.style.textAlign = "center";

    for (let i = 0; i < 60; i++) {
        const heart = document.createElement("span");
        heart.innerHTML = "✦";
        heart.style.position = "fixed";
        heart.style.left = Math.random() * 100 + "vw";
        heart.style.top = Math.random() * 100 + "vh";
        heart.style.color = "#c9a1ff";
        heart.style.fontSize = "20px";
        heart.style.animation = "glow 2s infinite alternate";
        document.body.appendChild(heart);
    }
});
