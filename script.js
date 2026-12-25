
const video = document.getElementById("christmasVideo");
const loader = document.getElementById("loader");
const loadingText = document.getElementById("loadingText");
const retryBtn = document.getElementById("retryBtn");
const soundBtn = document.getElementById("soundBtn");

let started = false;

async function startVideo() {
    if (started) return;

    try {
        await video.play();

        started = true;

        loader.classList.add("hidden");
        soundBtn.disabled = false;

    } catch (error) {
        loadingText.textContent =
            "Tap below to start 😋";

        retryBtn.hidden = false;
    }
}

function videoReady() {
    if (started) return;

    if (video.readyState >= 3) {
        startVideo();
    }
}

// Video loading events
video.addEventListener("canplay", videoReady);
video.addEventListener("loadeddata", videoReady);

// Video error
video.addEventListener("error", () => {
    loadingText.textContent =
        "Oops! Video couldn't be loaded :(";

    retryBtn.hidden = true;
});

// Retry button
retryBtn.addEventListener("click", async () => {
    retryBtn.hidden = true;
    loadingText.textContent = "Starting your surprise ♡";

    await startVideo();
});

// Sound toggle
video.muted = false;
soundBtn.textContent = "♫ Sound on";

soundBtn.addEventListener("click", () => {
    video.muted = !video.muted;

    soundBtn.textContent = video.muted
        ? "♫ Turn sound on"
        : "♫ Sound on";
});

// Start loading
video.load();
videoReady();
