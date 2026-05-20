const hackButton = document.querySelector("#hackButton");
const hackScreen = document.querySelector("#hackScreen");
const revealButton = document.querySelector("#revealButton");
const introScreen = document.querySelector("#introScreen");
const celebration = document.querySelector("#celebration");
const canvas = document.querySelector("#confettiCanvas");
const ctx = canvas.getContext("2d");
const storyVideos = document.querySelectorAll(".memory-story video");
const danceVideo = document.querySelector("#danceVideo");
const reelFrame = document.querySelector(".reel-frame");
const reelLabel = document.querySelector("#reelLabel");
const introTitle = document.querySelector("#introTitle");
const consoleLine = document.querySelector("#consoleLine");
const danceStatus = document.querySelector("#danceStatus");
const memoryStory = document.querySelector("#memoryStory");
const backDanceButton = document.querySelector("#backDanceButton");

let confetti = [];
let animationFrame = null;
let introStep = "dog";
let storyTimer = null;
let dogDanceStart = 0;

function sizeCanvas() {
  canvas.width = window.innerWidth * window.devicePixelRatio;
  canvas.height = window.innerHeight * window.devicePixelRatio;
  ctx.setTransform(window.devicePixelRatio, 0, 0, window.devicePixelRatio, 0, 0);
}

function createConfettiPiece() {
  const colors = ["#ff5e96", "#ffd166", "#2ec4b6", "#2f80ed", "#ff7a59", "#ffffff"];

  return {
    x: Math.random() * window.innerWidth,
    y: -24 - Math.random() * window.innerHeight,
    size: 7 + Math.random() * 9,
    speed: 2.8 + Math.random() * 4.6,
    drift: -1.8 + Math.random() * 3.6,
    rotation: Math.random() * Math.PI,
    rotationSpeed: -0.16 + Math.random() * 0.32,
    color: colors[Math.floor(Math.random() * colors.length)]
  };
}

function seedConfetti(amount = 180) {
  confetti = Array.from({ length: amount }, createConfettiPiece);
}

function drawConfetti() {
  ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);

  confetti.forEach((piece) => {
    piece.y += piece.speed;
    piece.x += piece.drift;
    piece.rotation += piece.rotationSpeed;

    if (piece.y > window.innerHeight + 30) {
      Object.assign(piece, createConfettiPiece(), { y: -30 });
    }

    ctx.save();
    ctx.translate(piece.x, piece.y);
    ctx.rotate(piece.rotation);
    ctx.fillStyle = piece.color;
    ctx.fillRect(-piece.size / 2, -piece.size / 2, piece.size, piece.size * 0.62);
    ctx.restore();
  });

  animationFrame = requestAnimationFrame(drawConfetti);
}

function startCelebration() {
  introScreen.classList.add("hidden");
  celebration.classList.remove("hidden");
  danceVideo.pause();
  sizeCanvas();
  seedConfetti();
  drawConfetti();
  window.scrollTo({ top: 0, behavior: "smooth" });
  startMemoryStory();

  window.setTimeout(() => {
    cancelAnimationFrame(animationFrame);
    ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
  }, 9500);
}

function startHuskyPrank() {
  hackScreen.classList.add("hidden");
  introScreen.classList.remove("hidden");
  window.scrollTo({ top: 0, behavior: "smooth" });
  resetToDogDance();
}

function resetToDogDance() {
  introStep = "dog";
  hackScreen.classList.add("hidden");
  introScreen.classList.remove("hidden");
  celebration.classList.add("hidden");
  window.clearInterval(storyTimer);
  cancelAnimationFrame(animationFrame);
  ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);

  reelLabel.textContent = "famous dog dance";
  introTitle.textContent = "Project hacked?";
  consoleLine.textContent = "model_accuracy.exe stopped working...";
  danceStatus.textContent = "dog_dance.mp4 loading...";
  revealButton.textContent = "Click: go to cat dance";

  if (!danceVideo.src.endsWith("husky1.mp4")) {
    danceVideo.src = "assets/husky1.mp4";
    danceVideo.load();
  }

  window.scrollTo({ top: 0, behavior: "smooth" });
  playDogDanceHalf();
}

function playDogDanceHalf() {
  danceVideo.loop = false;
  danceVideo.classList.remove("ready");

  const setStart = () => {
    dogDanceStart = danceVideo.duration ? danceVideo.duration / 2 : 0;
    const showDance = () => {
      danceVideo.classList.add("ready");
      danceVideo.play().catch(() => {});
    };

    danceVideo.addEventListener("seeked", showDance, { once: true });
    danceVideo.currentTime = dogDanceStart;
  };

  if (danceVideo.readyState >= 1) {
    setStart();
  } else {
    danceVideo.addEventListener("loadedmetadata", setStart, { once: true });
  }
}

function switchToCatDance() {
  introStep = "cat";
  reelFrame.classList.add("video-switching");
  danceVideo.loop = true;
  danceVideo.classList.remove("ready");
  danceVideo.src = "assets/husky2.mp4";
  danceVideo.load();
  danceVideo.addEventListener(
    "loadeddata",
    () => {
      danceVideo.classList.add("ready");
      danceVideo.play().catch(() => {});
    },
    { once: true }
  );
  reelLabel.textContent = "cat dance unlocked";
  introTitle.textContent = "Patch file found";
  consoleLine.textContent = "running recovery_script.py...";
  danceStatus.textContent = "cat_dance.mp4 loading...";
  revealButton.textContent = "Run final patch";

  window.setTimeout(() => {
    reelFrame.classList.remove("video-switching");
  }, 420);
}

function startMemoryStory() {
  const tiles = [...memoryStory.querySelectorAll(".memory-tile")];
  const gap = 30;
  let index = 0;

  window.clearInterval(storyTimer);
  storyTimer = window.setInterval(() => {
    index = (index + 1) % tiles.length;
    const nextLeft = tiles[index].offsetLeft - memoryStory.offsetLeft - gap;

    memoryStory.scrollTo({
      left: nextLeft,
      behavior: "smooth",
    });
  }, 2800);
}

revealButton.addEventListener("click", () => {
  if (introStep === "dog") {
    switchToCatDance();
    return;
  }

  startCelebration();
});

hackButton.addEventListener("click", startHuskyPrank);

danceVideo.addEventListener("loadedmetadata", () => {
  if (introStep === "dog") {
    dogDanceStart = danceVideo.duration / 2;
  }
});

danceVideo.addEventListener("timeupdate", () => {
  if (introStep === "dog" && dogDanceStart && danceVideo.currentTime < dogDanceStart - 0.25) {
    danceVideo.currentTime = dogDanceStart;
  }
});

danceVideo.addEventListener("ended", () => {
  if (introStep === "dog") {
    danceVideo.currentTime = dogDanceStart;
    danceVideo.play().catch(() => {});
  }
});

backDanceButton.addEventListener("click", resetToDogDance);

const videoObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      const video = entry.target;

      if (entry.isIntersecting) {
        video.play().catch(() => {});
      } else {
        video.pause();
      }
    });
  },
  { threshold: 0.65 }
);

storyVideos.forEach((video) => videoObserver.observe(video));

window.addEventListener("resize", () => {
  if (!celebration.classList.contains("hidden")) {
    sizeCanvas();
  }
});
