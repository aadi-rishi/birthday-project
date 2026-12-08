/*=========================================================
                FOR SAKSHI
            Premium Birthday Website
=========================================================*/

const loader = document.getElementById("loader");
const welcome = document.getElementById("welcome");
const passwordSection = document.getElementById("passwordSection");
const cakeSection = document.getElementById("cakeSection");
const giftSection = document.getElementById("giftSection");
const envelopeSection = document.getElementById("envelopeSection");
const letterSection = document.getElementById("letterSection");
const gallerySection = document.getElementById("gallerySection");
const timelineSection = document.getElementById("timelineSection");
const finalSection = document.getElementById("finalSection");

const bgMusic = document.getElementById("bgMusic");
const musicBtn = document.getElementById("musicBtn");
const startBtn = document.getElementById("startBtn");
const passwordInput = document.getElementById("passwordInput");
const passwordBtn = document.getElementById("passwordBtn");
const passwordMessage = document.getElementById("passwordMessage");

window.addEventListener("load", initialize);

function initialize() {
    document.body.classList.add("vintage-scrapbook-theme");
    document.documentElement.style.colorScheme = "dark";
    startLoader();
    setupMusic();
    setupCursorGlow();
    setupEvents();
}

function startLoader() {
    loader.classList.remove("hidden");
    setTimeout(() => {
        loader.style.opacity = "0";
        setTimeout(() => {
            loader.style.display = "none";
            welcome.classList.remove("hidden");
            welcome.classList.add("fade-in");
        }, 700);
    }, 2500);
}

let customMusicLoaded = false;

function handleMusicUpload(file) {
    if (!file) return;
    const objectUrl = URL.createObjectURL(file);
    customMusicLoaded = true;
    bgMusic.src = objectUrl;
    bgMusic.load();
    bgMusic.currentTime = 0;
    bgMusic.volume = 0.45;
    bgMusic.play().then(() => {
        musicBtn.classList.add("playing");
        musicBtn.innerHTML = "🎵";
    }).catch(() => {});

    const uploadBtn = document.getElementById("uploadMusicBtn");
    if (uploadBtn) {
        const labelNode = uploadBtn.firstChild;
        if (labelNode && labelNode.nodeType === Node.TEXT_NODE) {
            labelNode.textContent = "🎶 " + file.name.slice(0, 16) + (file.name.length > 16 ? "…" : "") + " ";
        }
    }
    const modalLabel = document.getElementById("modalMusicLabel");
    const modalItem = document.getElementById("modalMusicItem");
    if (modalLabel) modalLabel.textContent = "Loaded: " + file.name;
    if (modalItem) modalItem.classList.add("is-uploaded");
}

function setupMusic() {
    bgMusic.volume = 0.35;
    const musicFileInput = document.getElementById("musicFileInput");
    const modalMusicFileInput = document.getElementById("modalMusicFileInput");
    if (musicFileInput) {
        musicFileInput.addEventListener("change", (e) => {
            if (e.target.files && e.target.files[0]) handleMusicUpload(e.target.files[0]);
        });
    }
    if (modalMusicFileInput) {
        modalMusicFileInput.addEventListener("change", (e) => {
            if (e.target.files && e.target.files[0]) handleMusicUpload(e.target.files[0]);
        });
    }

    musicBtn.addEventListener("click", () => {
        if (bgMusic.paused) {
            bgMusic.play().then(() => {
                musicBtn.classList.add("playing");
                musicBtn.innerHTML = "🎵";
            }).catch(() => {
                alert("No song found in music/song.mp3 yet! Click '🎶 Add Music' next to this button to select a song from your device.");
            });
        } else {
            bgMusic.pause();
            musicBtn.classList.remove("playing");
            musicBtn.innerHTML = "🔇";
        }
    });
}

function setupCursorGlow() {
    const glow = document.getElementById("cursor-glow");
    document.addEventListener("mousemove", (e) => {
        glow.style.left = e.clientX + "px";
        glow.style.top = e.clientY + "px";
    });
}

function setupEvents() {
    startBtn.addEventListener("click", showPassword);
    passwordBtn.addEventListener("click", checkPassword);
    passwordInput.addEventListener("keydown", (event) => {
        if (event.key === "Enter") checkPassword();
    });
}

function showPassword() {
    if (bgMusic.paused) {
        bgMusic.volume = 0;
        bgMusic.play().then(() => {
            let vol = 0;
            const fade = setInterval(() => {
                vol += 0.02;
                bgMusic.volume = Math.min(vol, 0.35);
                if (vol >= 0.35) clearInterval(fade);
            }, 150);
            musicBtn.classList.add("playing");
            musicBtn.innerHTML = "🎵";
        }).catch(err => console.log(err));
    }
    fadeToNextSection(welcome, passwordSection);
}

function checkPassword() {
    const password = passwordInput.value.trim();
    if (password === "0912") {
        passwordMessage.textContent = "Welcome, Sakshi";
        if (typeof confetti !== "undefined") {
            confetti({ particleCount: 180, spread: 90, origin: { y: 0.6 } });
        }
        passwordInput.disabled = true;
        passwordBtn.disabled = true;
        setTimeout(() => {
            fadeToNextSection(passwordSection, cakeSection);
        }, 1200);
    } else {
        passwordMessage.textContent = "❌ Wrong Password";
        passwordMessage.className = "error";
        passwordInput.classList.remove("shake");
        void passwordInput.offsetWidth;
        passwordInput.classList.add("shake");
    }
}

function fadeToNextSection(current, next) {
    current.classList.add("hidden");
    next.classList.remove("hidden");
    next.classList.add("fade-in");
    window.scrollTo({ top: 0, behavior: "smooth" });
}

/*=========================================================
                INTERACTIVE CAKE CUTTING (MOVABLE KNIFE)
=========================================================*/
const cakeKnife = document.getElementById("cakeKnife");
const cakeStage = document.querySelector(".cake-stage");
const cakeHitZone = document.getElementById("cakeHitZone");
const cakeCutOverlay = document.getElementById("cakeCutOverlay");
const cakeStatus = document.getElementById("cakeStatus");
const cakeContinue = document.getElementById("cakeContinue");
const knifeLabel = cakeKnife ? cakeKnife.querySelector(".knife-label") : null;
let cakeCutDone = false;
let draggingKnife = false;

function cakePoint(event) {
    const rect = cakeStage.getBoundingClientRect();
    const clampedX = Math.max(4, Math.min(96, ((event.clientX - rect.left) / rect.width) * 100));
    const clampedY = Math.max(4, Math.min(96, ((event.clientY - rect.top) / rect.height) * 100));
    return { pctX: clampedX, pctY: clampedY };
}

function isKnifeOverCake(pctX, pctY) {
    return pctX >= 26 && pctX <= 71 && pctY >= 68 && pctY <= 96;
}

function sliceCakeAt(targetPctX, targetPctY) {
    if (cakeCutDone) return;
    cakeCutDone = true;
    draggingKnife = false;
    cakeKnife.classList.remove("is-dragging");

    cakeKnife.style.left = `${targetPctX}%`;
    cakeKnife.style.top = `${targetPctY}%`;
    cakeKnife.classList.add("knife-cutting");
    if (knifeLabel) knifeLabel.textContent = "Sliced! ✨";

    const line = document.createElement("span");
    line.className = "cake-cut-line single-cut";
    line.style.left = "35%";
    line.style.top = "79%";
    line.style.width = "26%";
    line.style.transform = "rotate(11deg)";
    cakeCutOverlay.appendChild(line);

    const sliceGlow = document.createElement("span");
    sliceGlow.className = "cake-slice-wedge";
    cakeCutOverlay.appendChild(sliceGlow);

    cakeStatus.textContent = "Yay! The cake is sliced! Make a wish & click Continue > 🎂";
    cakeStage.classList.add("cake-sliced");
    if (cakeHitZone) cakeHitZone.classList.remove("is-target-active");
    cakeContinue.classList.remove("hidden");

    if (typeof confetti !== "undefined") {
        confetti({ particleCount: 160, spread: 95, origin: { y: 0.7 } });
    }
}

cakeKnife.addEventListener("pointerdown", (event) => {
    if (cakeCutDone) return;
    draggingKnife = true;
    cakeKnife.setPointerCapture(event.pointerId);
    cakeKnife.classList.add("is-dragging");
    if (cakeHitZone) cakeHitZone.classList.add("is-target-active");
    if (knifeLabel) knifeLabel.textContent = "Move over cake…";
    cakeStatus.textContent = "Keep moving the knife over the cake to slice it…";
    event.preventDefault();
});

cakeKnife.addEventListener("pointermove", (event) => {
    if (!draggingKnife || cakeCutDone) return;
    const pt = cakePoint(event);
    cakeKnife.style.left = `${pt.pctX}%`;
    cakeKnife.style.top = `${pt.pctY}%`;
    if (isKnifeOverCake(pt.pctX, pt.pctY)) sliceCakeAt(pt.pctX, pt.pctY);
});

cakeKnife.addEventListener("pointerup", (event) => {
    if (!draggingKnife) return;
    draggingKnife = false;
    cakeKnife.classList.remove("is-dragging");
    if (cakeHitZone) cakeHitZone.classList.remove("is-target-active");
    if (cakeCutDone) return;

    const pt = cakePoint(event);
    if (isKnifeOverCake(pt.pctX, pt.pctY)) {
        sliceCakeAt(pt.pctX, pt.pctY);
    } else {
        if (knifeLabel) knifeLabel.textContent = "Drag me to cake ↗";
        cakeStatus.textContent = "Move the knife all the way over the cake to slice it! 🔪🎂";
    }
});

cakeKnife.addEventListener("pointercancel", () => {
    draggingKnife = false;
    cakeKnife.classList.remove("is-dragging");
    if (cakeHitZone) cakeHitZone.classList.remove("is-target-active");
});

cakeContinue.addEventListener("click", () => {
    fadeToNextSection(cakeSection, giftSection);
});

/*=========================================================
                    GIFT & ENVELOPE
=========================================================*/
const giftBox = document.getElementById("giftBox");
giftBox.addEventListener("click", openGift);

function openGift() {
    if (giftBox.classList.contains("open")) return;
    giftBox.classList.add("open");
    createGiftSparkles();
    setTimeout(() => fadeToNextSection(giftSection, envelopeSection), 2200);
}

function createGiftSparkles() {
    for (let i = 0; i < 40; i++) {
        const spark = document.createElement("div");
        spark.className = "gift-spark";
        spark.style.left = (Math.random() * 220) + "px";
        spark.style.top = (Math.random() * 180) + "px";
        spark.style.background = `hsl(${Math.random() * 360},100%,75%)`;
        spark.style.transform = `rotate(${Math.random() * 360}deg)`;
        giftBox.appendChild(spark);

        const x = (Math.random() - 0.5) * 320;
        const y = (Math.random() - 0.5) * 320;
        spark.animate([
            { transform: "translate(0,0) scale(1)", opacity: 1 },
            { transform: `translate(${x}px,${y}px) scale(0)`, opacity: 0 }
        ], { duration: 1500, easing: "ease-out" });

        setTimeout(() => spark.remove(), 1500);
    }
}

const envelope = document.getElementById("envelope");
envelope.addEventListener("click", openEnvelope);

function openEnvelope() {
    if (envelope.classList.contains("open")) return;
    envelope.classList.add("open");
    setTimeout(() => {
        fadeToNextSection(envelopeSection, letterSection);
        startTypewriter();
    }, 1800);
}

/*=========================================================
                TYPEWRITER & NAVIGATION
=========================================================*/
const typewriter = document.getElementById("typewriter");
const letterLines = [
    "We became friends in a very strange way, from being captain to becoming best friends. It's been such a long journey, and we've come so far. We have shared so many memories together (on the phone 😂😂).",
    "",
    "In my life, you are one of the best things that has ever happened to me, and I never wanna lose you.",
    "",
    "You are such a nice person, and I actually admire you a lot. So, change mat hona, aur thoda befikre hoke jiyo, just like the old times. ❤️"
];

function startTypewriter() {
    typewriter.innerHTML = "";
    writeLine(0);
}

function writeLine(index) {
    if (index >= letterLines.length) return;
    const p = document.createElement("p");
    typewriter.appendChild(p);
    let char = 0;
    function typeChar() {
        if (char < letterLines[index].length) {
            p.textContent += letterLines[index][char];
            char++;
            setTimeout(typeChar, 35);
        } else {
            setTimeout(() => writeLine(index + 1), 250);
        }
    }
    typeChar();
}

document.getElementById("nextGallery").addEventListener("click", () => {
    fadeToNextSection(letterSection, gallerySection);
});

const galleryImages = document.querySelectorAll(".gallery img");
const lightbox = document.getElementById("lightbox");
const lightboxImage = document.querySelector("#lightbox img");
const closeLightbox = document.getElementById("closeLightbox");
let currentImage = 0;

galleryImages.forEach((image, index) => {
    image.addEventListener("click", () => {
        currentImage = index;
        openLightbox(index);
    });
});

function openLightbox(index) {
    lightboxImage.src = galleryImages[index].src;
    lightbox.classList.add("active");
}

function closeGallery() {
    lightbox.classList.remove("active");
}

closeLightbox.addEventListener("click", closeGallery);
lightbox.addEventListener("click", (e) => {
    if (e.target === lightbox) closeGallery();
});

document.addEventListener("keydown", (event) => {
    if (!lightbox.classList.contains("active")) return;
    if (event.key === "ArrowRight") {
        currentImage = (currentImage + 1) % galleryImages.length;
        openLightbox(currentImage);
    } else if (event.key === "ArrowLeft") {
        currentImage = (currentImage - 1 + galleryImages.length) % galleryImages.length;
        openLightbox(currentImage);
    } else if (event.key === "Escape") {
        closeGallery();
    }
});

document.getElementById("nextTimeline").addEventListener("click", () => {
    fadeToNextSection(gallerySection, timelineSection);
});

document.getElementById("finishBtn").addEventListener("click", () => {
    fadeToNextSection(timelineSection, finalSection);
    startCelebration();
});

document.getElementById("replayBtn").addEventListener("click", () => {
    location.reload();
});

/*=========================================================
                CELEBRATION & SKY EFFECTS
=========================================================*/
let heartInterval, petalInterval, sparkleInterval;

function startCelebration() {
    launchFireworks();
    const fireworkInterval = setInterval(launchFireworks, 1500);
    startConfetti();
    for (let i = 0; i < 30; i++) setTimeout(createHeart, i * 80);
    heartInterval = setInterval(createHeart, 150);
    petalInterval = setInterval(createPetal, 800);
    sparkleInterval = setInterval(createSparkle, 250);

    setTimeout(() => {
        clearInterval(fireworkInterval);
        clearInterval(heartInterval);
        clearInterval(petalInterval);
        clearInterval(sparkleInterval);
        document.body.style.transition = "background 2s ease";
        document.body.style.background = "#000";
    }, 15000);
}

const heartsContainer = document.getElementById("hearts");
function createHeart() {
    const heart = document.createElement("div");
    heart.className = "heart";
    heart.innerHTML = "❤️";
    heart.style.left = Math.random() * 100 + "vw";
    heart.style.fontSize = (18 + Math.random() * 20) + "px";
    heart.style.animationDuration = (4 + Math.random() * 3) + "s";
    heartsContainer.appendChild(heart);
    setTimeout(() => heart.remove(), 7000);
}

const petalsContainer = document.getElementById("petals");
function createPetal() {
    const petal = document.createElement("div");
    petal.className = "petal";
    petal.style.left = Math.random() * 100 + "vw";
    petal.style.animationDuration = (6 + Math.random() * 4) + "s";
    petalsContainer.appendChild(petal);
    setTimeout(() => petal.remove(), 10000);
}

const sparklesContainer = document.getElementById("sparkles");
function createSparkle() {
    const sparkle = document.createElement("div");
    sparkle.className = "sparkle";
    sparkle.style.left = Math.random() * 100 + "vw";
    sparkle.style.top = Math.random() * 100 + "vh";
    sparklesContainer.appendChild(sparkle);
    setTimeout(() => sparkle.remove(), 1200);
}

function launchFireworks() {
    if (typeof confetti === "undefined") return;
    confetti({ particleCount: 220, spread: 120, origin: { y: 0.6 } });
}

function startConfetti() {
    if (typeof confetti === "undefined") return;
    const end = Date.now() + 6000;
    (function frame() {
        confetti({ particleCount: 4, angle: 60, spread: 60, origin: { x: 0 } });
        confetti({ particleCount: 4, angle: 120, spread: 60, origin: { x: 1 } });
        if (Date.now() < end) requestAnimationFrame(frame);
    })();
}

setTimeout(() => {
    const heart = document.querySelector(".final-heart");
    if (heart) heart.classList.add("heartbeat");
}, 2000);

const stars = document.getElementById("stars");
for (let i = 0; i < 120; i++) {
    const star = document.createElement("div");
    star.className = "star";
    star.style.left = Math.random() * 100 + "vw";
    star.style.top = Math.random() * 100 + "vh";
    star.style.animationDelay = Math.random() * 2 + "s";
    star.style.animationDuration = (1 + Math.random() * 3) + "s";
    stars.appendChild(star);
}

setInterval(() => {
    const shooting = document.createElement("div");
    shooting.className = "shooting-star";
    shooting.style.left = (60 + Math.random() * 40) + "vw";
    shooting.style.top = Math.random() * 40 + "vh";
    document.getElementById("night-sky").appendChild(shooting);
    setTimeout(() => shooting.remove(), 1200);
}, 7000);

const balloonContainer = document.getElementById("balloons");
const balloonColors = ["#ff5ea8", "#ff7eb6", "#ffd166", "#7dd3fc", "#c084fc", "#ffffff"];

function createBalloon() {
    const balloon = document.createElement("div");
    balloon.className = "balloon";
    balloon.style.left = Math.random() * 100 + "vw";
    balloon.style.background = balloonColors[Math.floor(Math.random() * balloonColors.length)];
    balloon.style.animationDuration = (12 + Math.random() * 8) + "s";
    balloon.style.transform = `scale(${0.7 + Math.random() * 0.6})`;
    balloonContainer.appendChild(balloon);
    setTimeout(() => balloon.remove(), 22000);
}
setInterval(createBalloon, 2500);

/*=========================================================
    PHOTO FRAME UPLOADER, FALLBACK LOADER & AUTO-SAVE
=========================================================*/
function applyPhotoToFrame(targetId, dataUrl, saveToStorage = true) {
    const imgEl = document.getElementById(targetId);
    if (!imgEl) return;
    imgEl.dataset.customUploaded = "1";
    imgEl.src = dataUrl;
    imgEl.style.display = "block";
    if (imgEl.parentElement) imgEl.parentElement.classList.add("has-photo");
    if (saveToStorage) {
        try {
            localStorage.setItem("sakshi_frame_" + targetId, dataUrl);
        } catch (err) {}
    }
}

document.querySelectorAll("img[data-fallbacks]").forEach((imgEl) => {
    const targetId = imgEl.id;
    let saved = null;
    try {
        saved = localStorage.getItem("sakshi_frame_" + targetId);
    } catch (e) {}

    if (saved) {
        applyPhotoToFrame(targetId, saved, false);
        return;
    }

    const fallbacks = (imgEl.getAttribute("data-fallbacks") || "").split(",").map(s => s.trim()).filter(Boolean);
    let idx = 0;

    const tryNextFallback = () => {
        if (imgEl.dataset.customUploaded === "1") return;
        if (idx < fallbacks.length) {
            imgEl.src = fallbacks[idx++];
        } else {
            imgEl.style.display = "none";
            if (imgEl.parentElement) imgEl.parentElement.classList.remove("has-photo");
        }
    };

    imgEl.addEventListener("load", () => {
        if (imgEl.naturalWidth > 0) {
            imgEl.style.display = "block";
            if (imgEl.parentElement) imgEl.parentElement.classList.add("has-photo");
        }
    });

    imgEl.addEventListener("error", tryNextFallback);

    if (imgEl.complete) {
        if (imgEl.naturalWidth > 0) {
            imgEl.style.display = "block";
            if (imgEl.parentElement) imgEl.parentElement.classList.add("has-photo");
        } else {
            tryNextFallback();
        }
    }
});

document.querySelectorAll('input[type="file"][data-target]').forEach((input) => {
    input.addEventListener("change", (event) => {
        const file = event.target.files && event.target.files[0];
        if (!file) return;
        const targetId = input.getAttribute("data-target");
        const reader = new FileReader();
        reader.onload = (e) => {
            applyPhotoToFrame(targetId, e.target.result, true);
            if (input.closest(".pm-item")) input.closest(".pm-item").classList.add("is-uploaded");
        };
        reader.readAsDataURL(file);
    });
});

const openPhotoManagerBtn = document.getElementById("openPhotoManagerBtn");
const photoManagerModal = document.getElementById("photoManagerModal");
const closePhotoManagerBtn = document.getElementById("closePhotoManagerBtn");
const donePhotoManagerBtn = document.getElementById("donePhotoManagerBtn");
const clearSavedPhotosBtn = document.getElementById("clearSavedPhotosBtn");

if (openPhotoManagerBtn && photoManagerModal) {
    openPhotoManagerBtn.addEventListener("click", () => photoManagerModal.classList.remove("hidden"));
    const closePm = () => photoManagerModal.classList.add("hidden");
    if (closePhotoManagerBtn) closePhotoManagerBtn.addEventListener("click", closePm);
    if (donePhotoManagerBtn) donePhotoManagerBtn.addEventListener("click", closePm);
    photoManagerModal.addEventListener("click", (e) => {
        if (e.target === photoManagerModal) closePm();
    });
    if (clearSavedPhotosBtn) {
        clearSavedPhotosBtn.addEventListener("click", () => {
            Object.keys(localStorage).forEach((k) => {
                if (k.startsWith("sakshi_frame_")) localStorage.removeItem(k);
            });
            location.reload();
        });
    }
}