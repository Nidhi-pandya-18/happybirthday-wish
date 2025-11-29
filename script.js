const frames = document.querySelectorAll(".frame");
const typingText = document.getElementById("typingText");
const balloonArea = document.getElementById("balloonArea");
const startOverlay = document.getElementById("startOverlay");
const startBtn = document.getElementById("startBtn");
const bgMusic = document.getElementById("bgMusic");

// cake elements
const bottomLayer = document.querySelector(".cake-layer.bottom");
const middleLayer = document.querySelector(".cake-layer.middle");
const topLayer = document.querySelector(".cake-layer.top");
const candleWrapper = document.querySelector(".candle-wrapper");
const blowBtn = document.getElementById("blowBtn");
const flame = document.getElementById("flame");
const finalWish = document.getElementById("finalWish");
const confettiLayer = document.getElementById("confettiLayer");

let currentFrameIndex = 0;
let isFlameLit = true;

/* helpers */
function showFrame(index) {
  frames.forEach((f, i) => {
    f.classList.toggle("active", i === index);
  });
  currentFrameIndex = index;
}

function typeText(element, text, speed, onComplete) {
  element.textContent = "";
  let i = 0;
  function step() {
    if (i < text.length) {
      element.textContent += text.charAt(i);
      i++;
      setTimeout(step, speed);
    } else if (onComplete) {
      onComplete();
    }
  }
  step();
}

function createBalloons() {
  balloonArea.innerHTML = "";

  const count = 40; // lots of balloons 🎈

  for (let i = 0; i < count; i++) {
    const b = document.createElement("div");
    b.className = "balloon";

    // random horizontal position
    b.style.left = Math.random() * 100 + "%";

    // random size (0.7x to 1.5x)
    const scale = 0.7 + Math.random() * 0.8;
    b.style.setProperty("--scale", scale.toString());

    // random duration (8–14 seconds)
    const duration = 8 + Math.random() * 6;
    b.style.setProperty("--dur", `${duration}s`);

    // negative delay so they start at different heights
    const delay = Math.random() * 4;
    b.style.animationDelay = `-${delay}s`;

    balloonArea.appendChild(b);
  }
}


function createConfetti() {
  for (let i = 0; i < 70; i++) {
    const piece = document.createElement("div");
    piece.className = "confetti-piece";
    piece.style.left = Math.random() * 100 + "%";
    piece.style.animationDelay = -(Math.random() * 3.5) + "s";
    confettiLayer.appendChild(piece);
  }
}

/* timeline */
function startTimeline() {
  const message =
    "Up to today it’s your birthday, so I wanted to do something a little special. This is my tiny web-card just for you. 💝";

  showFrame(0);
  typeText(typingText, message, 45, () => {
    setTimeout(() => {
      // frame 2 – balloons
      showFrame(1);
      createBalloons();

      setTimeout(() => {
        // frame 3 – photos
        showFrame(2);

        setTimeout(() => {
          // frame 4 – time for cake
          showFrame(3);

          setTimeout(() => {
            // frame 5 – cake
            showFrame(4);
            startCakeEntrance();
          }, 2800);
        }, 3500);
      }, 3800);
    }, 1000);
  });
}

function startCakeEntrance() {
  setTimeout(() => bottomLayer.classList.add("drop-in"), 250);
  setTimeout(() => middleLayer.classList.add("drop-in"), 800);
  setTimeout(() => topLayer.classList.add("drop-in"), 1350);
  setTimeout(() => candleWrapper.classList.add("candle-drop"), 1900);
  setTimeout(() => {
    blowBtn.disabled = false;
    blowBtn.classList.add("enabled");
  }, 2300);
}

/* blow candle */
function blowCandle() {
  if (!isFlameLit) return;
  isFlameLit = false;

  if (flame) {
    flame.style.display = "none";
  }

  blowBtn.textContent = "Candle is already out 💕";
  blowBtn.disabled = true;

  createConfetti();

  setTimeout(() => {
    finalWish.style.opacity = 1;
  }, 600);
}

/* start overlay + music */
startBtn.addEventListener("click", () => {
  startOverlay.style.display = "none";

  if (bgMusic) {
    bgMusic.currentTime = 0;
    bgMusic.play().catch(() => {
      console.log("Autoplay blocked; user interaction already happened though.");
    });
  }

  startTimeline();
});

blowBtn.addEventListener("click", blowCandle);
