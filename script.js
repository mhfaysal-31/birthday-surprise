
/* =====================================
   A LITTLE WORLD FOR YOU 💙
===================================== */

const screens = document.querySelectorAll(".screen");
let currentScreen = 0;

const introBtn = document.getElementById("introBtn");
const nextButtons = document.querySelectorAll(".next-btn");


// NAVIGATION

function showScreen(index) {
    if (index < 0 || index >= screens.length) return;

    const previousScreen = screens[currentScreen];
    previousScreen.classList.remove("active");
    stopFloatingHearts(previousScreen);

    currentScreen = index;
    screens[currentScreen].classList.add("active");
    startFloatingHearts(screens[currentScreen]);

    const screenId = screens[currentScreen].id;

    if (screenId === "screen2") startFireworkShow();
    if (screenId === "screen3") restartCakeAnimation();
    if (screenId === "screen5") startLetter();
}

if (introBtn) {
    introBtn.addEventListener("click", () => showScreen(1));
}

nextButtons.forEach(button => {
    button.addEventListener("click", () => {
        showScreen(currentScreen + 1);
    });
});


/* =====================================
   RESTART CAKE ANIMATION
===================================== */

const wishBtn = document.getElementById("wishBtn");
const wishText = document.getElementById("wishText");

let candleBlown = false;

function restartCakeAnimation() {
    const animatedElements = document.querySelectorAll(
        ".cake-plate, .cake-bottom, .cake-middle, .cake-top, .candles .candle"
    );

    animatedElements.forEach(element => {
        element.style.animation = "none";
        void element.offsetWidth;
        element.style.animation = "";
    });

    document.querySelectorAll(".candles .flame").forEach(flame => {
        flame.style.opacity = "1";
        flame.style.animation = "";
        flame.style.transform = "";
    });

    candleBlown = false;

    if (wishBtn) {
        wishBtn.disabled = false;
        wishBtn.textContent = "Touch Here🫵";
    }

    if (wishText) wishText.textContent = "";
}


/* =====================================
   GRAND CINEMATIC FIREWORKS 🎆
===================================== */

let fireworksLayer = document.querySelector(".fireworks-layer");

if (!fireworksLayer) {
    fireworksLayer = document.createElement("div");
    fireworksLayer.className = "fireworks-layer";
    document.body.appendChild(fireworksLayer);
}

const fireworkColors = [
    "#238bff",
    "#8bc5ff",
    "#ffffff",
    "#ffd166",
    "#ff7eb6",
    "#b8a1ff",
    "#d7a6ff",
    "#75ffe7"
];

function createFirework(x, y, size = 1) {
    const burst = document.createElement("div");
    burst.className = "firework";

    burst.style.left = x + "px";
    burst.style.top = y + "px";

    fireworksLayer.appendChild(burst);

    const isMobile = window.matchMedia("(max-width: 600px)").matches;
    const count = isMobile
        ? Math.floor(24 + Math.random() * 9)
        : Math.floor(42 + Math.random() * 13);
    const color = fireworkColors[
        Math.floor(Math.random() * fireworkColors.length)
    ];

    const flash = document.createElement("span");
    flash.className = "firework-flash";
    burst.appendChild(flash);

    for (let i = 0; i < count; i++) {
        const spark = document.createElement("span");
        spark.className = "spark";

        const angle = (Math.PI * 2 * i) / count;
        const distance = (65 + Math.random() * 105) * size;

        spark.style.setProperty("--x", Math.cos(angle) * distance + "px");
        spark.style.setProperty("--y", Math.sin(angle) * distance + "px");

        spark.style.background = color;
        spark.style.boxShadow = `0 0 8px ${color}, 0 0 18px ${color}`;
        spark.style.width = (2 + Math.random() * 3) + "px";
        spark.style.height = (2 + Math.random() * 3) + "px";
        spark.style.animationDuration = (1.1 + Math.random() * 0.8) + "s";

        burst.appendChild(spark);
    }

    const trailCount = window.matchMedia("(max-width: 600px)").matches ? 6 : 11;
    for (let i = 0; i < trailCount; i++) {
        const trail = document.createElement("span");
        trail.className = "firework-trail";

        const angle = Math.random() * Math.PI * 2;
        const distance = (90 + Math.random() * 110) * size;

        trail.style.setProperty("--x", Math.cos(angle) * distance + "px");
        trail.style.setProperty("--y", Math.sin(angle) * distance + "px");

        trail.style.background = color;
        trail.style.boxShadow = `0 0 8px ${color}, 0 0 15px ${color}`;

        burst.appendChild(trail);
    }

    setTimeout(() => burst.remove(), 2500);
}


function createGrandFirework(x, y) {
    const isMobile = window.matchMedia("(max-width: 600px)").matches;
    createFirework(x, y, isMobile ? 0.82 : 1.15);

    if (!isMobile) {
        setTimeout(() => {
            createFirework(
                x + (Math.random() - 0.5) * 45,
                y + (Math.random() - 0.5) * 45,
                0.65
            );
        }, 180);
    }
}


function startFireworkShow() {
    const width = window.innerWidth;
    const height = window.innerHeight;

    const positions = [
        [width * .15, height * .25],
        [width * .85, height * .25],
        [width * .20, height * .65],
        [width * .80, height * .65],
        [width * .50, height * .15],
        [width * .50, height * .75]
    ];

    const isMobile = window.matchMedia("(max-width: 600px)").matches;
    const selectedPositions = isMobile ? positions.slice(0, 4) : positions;

    selectedPositions.forEach((position, index) => {
        setTimeout(() => {
            if (screens[currentScreen].id !== "screen2") return;
            createGrandFirework(position[0], position[1]);
        }, index * (isMobile ? 650 : 450));
    });

    const extraBursts = isMobile ? 5 : 12;
    for (let i = 0; i < extraBursts; i++) {
        setTimeout(() => {
            if (screens[currentScreen].id !== "screen2") return;

            createGrandFirework(
                45 + Math.random() * (width - 90),
                55 + Math.random() * (height * .65)
            );
        }, (isMobile ? 3000 : 3200) + i * (isMobile ? 850 : 500));
    }
}


/* =====================================
   CANDLE BLOW OUT
===================================== */

if (wishBtn) {
    wishBtn.addEventListener("click", () => {
        if (candleBlown) return;

        candleBlown = true;

        const candles = document.querySelectorAll(".candles .candle");

        candles.forEach((candle, index) => {
            const flame = candle.querySelector(".flame");

            if (flame) {
                flame.style.animation = "none";
                flame.style.opacity = "0";
                flame.style.transform = "scale(0)";
            }

            setTimeout(() => createSmoke(candle), index * 180);
        });

        if (wishText) {
            wishText.textContent =
                "Your wish is on its way to the stars! 💙✨";
        }

        wishBtn.textContent = "Wish Made! 💙";
        wishBtn.disabled = true;

        startWishFireworks();
        createConfetti();
    });
}


function createSmoke(candle) {
    const smoke = document.createElement("span");
    smoke.className = "candle-smoke";

    candle.appendChild(smoke);

    setTimeout(() => smoke.remove(), 1800);
}


function startWishFireworks() {
    const width = window.innerWidth;
    const height = window.innerHeight;

    const burstCount = window.matchMedia("(max-width: 600px)").matches ? 9 : 18;
    for (let i = 0; i < burstCount; i++) {
        setTimeout(() => {
            createGrandFirework(
                40 + Math.random() * (width - 80),
                40 + Math.random() * (height * .7)
            );
        }, i * 250);
    }
}


/* =====================================
   CONFETTI
===================================== */

function createConfetti() {
    const colors = [
        "#238bff",
        "#8bc5ff",
        "#ffffff",
        "#ffd166",
        "#a5d8ff"
    ];

    const confettiCount = window.matchMedia("(max-width: 600px)").matches ? 24 : 45;
    for (let i = 0; i < confettiCount; i++) {
        const confetti = document.createElement("div");

        confetti.style.position = "fixed";
        confetti.style.left = Math.random() * 100 + "vw";
        confetti.style.top = "-15px";
        confetti.style.width = "8px";
        confetti.style.height = "12px";

        confetti.style.background =
            colors[Math.floor(Math.random() * colors.length)];

        confetti.style.borderRadius = "3px";
        confetti.style.zIndex = "9999";
        confetti.style.pointerEvents = "none";

        document.body.appendChild(confetti);

        const animation = confetti.animate(
            [
                {
                    transform: "translateY(0) rotate(0deg)",
                    opacity: 1
                },
                {
                    transform: `translateY(${window.innerHeight + 50}px) rotate(${Math.random() * 1000}deg)`,
                    opacity: 0
                }
            ],
            {
                duration: 2000 + Math.random() * 2000,
                easing: "ease-out"
            }
        );

        animation.onfinish = () => confetti.remove();
    }
}


/* =====================================
   FLOATING LOVE HEARTS ❤️💚🤍💜🖤
===================================== */

const activeHeartAnimations = new WeakMap();

function startFloatingHearts(screen) {
    if (!screen) return;

    let container = screen.querySelector(".floating-hearts");
    if (!container) {
        container = document.createElement("div");
        container.className = "floating-hearts";
        container.style.position = "absolute";
        container.style.inset = "0";
        container.style.overflow = "hidden";
        container.style.pointerEvents = "none";
        container.style.zIndex = "1";
        screen.prepend(container);
    }

    stopFloatingHearts(screen);
    container.replaceChildren();

    const heartColors = ["❤️", "💚", "🤍", "💜", "🖤"];
    const isMobile = window.matchMedia("(max-width: 600px)").matches;
    const heartCount = isMobile ? 9 : 18;
    const animations = [];

    for (let i = 0; i < heartCount; i++) {
        const heart = document.createElement("span");
        heart.textContent = heartColors[Math.floor(Math.random() * heartColors.length)];
        heart.style.position = "absolute";
        heart.style.left = Math.random() * 100 + "%";
        heart.style.bottom = "-40px";
        heart.style.fontSize = (isMobile ? 10 : 12) + Math.random() * 10 + "px";
        heart.style.opacity = "0";

        container.appendChild(heart);

        const duration = 11000 + Math.random() * 7000;
        const drift = (Math.random() - 0.5) * 75;

        const animation = heart.animate(
            [
                {
                    transform: "translate3d(0,0,0) rotate(-15deg) scale(.7)",
                    opacity: 0
                },
                {
                    transform: "translate3d(0,-20vh,0) rotate(10deg) scale(1)",
                    opacity: .7,
                    offset: .2
                },
                {
                    transform: `translate3d(${drift}px,-65vh,0) rotate(-15deg) scale(1.05)`,
                    opacity: .6,
                    offset: .7
                },
                {
                    transform: `translate3d(${drift * 1.4}px,-115vh,0) rotate(20deg) scale(.7)`,
                    opacity: 0
                }
            ],
            {
                duration,
                iterations: Infinity,
                delay: Math.random() * -duration,
                easing: "linear"
            }
        );

        animations.push(animation);
    }

    activeHeartAnimations.set(screen, animations);
}

function stopFloatingHearts(screen) {
    if (!screen) return;

    const animations = activeHeartAnimations.get(screen) || [];
    animations.forEach(animation => animation.cancel());
    activeHeartAnimations.delete(screen);
}

/* Start hearts only on the first visible screen. */
startFloatingHearts(screens[currentScreen]);

/* Pause decorative animations when the page is in the background. */
document.addEventListener("visibilitychange", () => {
    if (document.hidden) {
        screens.forEach(stopFloatingHearts);
    } else {
        startFloatingHearts(screens[currentScreen]);
    }
});



/* =====================================
   LOVE LETTER
===================================== */

const typedLetter = document.getElementById("typedLetter");

const letterMessage = `You are one of the most beautiful parts of my life.

I hope your special day is filled with endless happiness, beautiful memories and countless reasons to smile.

No matter how many birthdays come and go, I wish to see you smiling in every single one of them.

Keep shining, keep smiling and always be happy.

<div class="birthday-message">
    <p class="message-intro">This is for you... 💌</p>

    <p class="love-poem">
        আমার ভিতর বাহিরে,<br>
        অন্তরে অন্তরে,<br>
        আছো তুমি হৃদয় জুড়ে। 💗
    </p>

    <p class="cute-message">
        রাগটা একটু কমাও পিচ্চি,<br>
        এত মিষ্টি মুখে রাগ একদম মানায় না! 🐣🥺
    </p>
</div>

Once again Happy Birthday My little kocchop-,-💙`;

let letterStarted = false;

function startLetter() {
    if (!typedLetter || letterStarted) return;

    letterStarted = true;
    typedLetter.textContent = "";

    let index = 0;

    function typeCharacter() {
        if (index < letterMessage.length) {
            typedLetter.textContent += letterMessage.charAt(index);
            index++;

            setTimeout(typeCharacter, 45);
        }
    }

    typeCharacter();
}


/* =====================================
   SEND BIRTHDAY WISH TO EMAIL 💌
===================================== */

const birthdayWishForm = document.getElementById("birthdayWishForm");
const birthdayWishInput = document.getElementById("birthdayWish");
const sendWishBtn = document.getElementById("sendWishBtn");
const wishStatus = document.getElementById("wishStatus");

if (birthdayWishForm) {
    birthdayWishForm.addEventListener("submit", async function (event) {
        event.preventDefault();

        if (!birthdayWishInput.value.trim()) {
            wishStatus.textContent = "Please write your birthday wish first. 💙";
            return;
        }

        sendWishBtn.disabled = true;
        sendWishBtn.textContent = "Sending Your Wish... 💌";
        wishStatus.textContent = "Sending your wish with love... 💙";

        try {
            const response = await fetch(
                "https://formsubmit.co/ajax/mhfaysal444@gmail.com",
                {
                    method: "POST",
                    body: new FormData(birthdayWishForm),
                    headers: {
                        "Accept": "application/json"
                    }
                }
            );

            const result = await response.json();

            if (response.ok && (result.success === "true" || result.success === true)) {
                wishStatus.textContent =
                    "Your wish has reached me! I can't wait to make you happy. 💙🎁";

                birthdayWishForm.reset();
                sendWishBtn.textContent = "Wish Sent Successfully! 💙";
            } else {
                throw new Error("Email submission failed.");
            }

        } catch (error) {
            wishStatus.textContent =
                "Something went wrong. Please try sending your wish again. 💙";

            sendWishBtn.disabled = false;
            sendWishBtn.textContent = "Try Again 💌";
        }
    });
}
