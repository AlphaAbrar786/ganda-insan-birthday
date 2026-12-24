
/* PREMIUM BIRTHDAY EXPERIENCE ❤️ */

function openBirthday() {
  document.getElementById("intro").classList.add("hidden");
  document.getElementById("main").classList.remove("hidden");

  const music = document.getElementById("birthdayMusic");
  const button = document.getElementById("musicButton");

  music.volume = 0.65;

  music.play().then(() => {
    button.innerText = "♫ Music ON";
  }).catch(() => {
    button.innerText = "♫ Tap for Music";
  });

  button.classList.remove("hidden");

  createHearts(25);

  window.scrollTo({
    top: 0,
    behavior: "smooth"
  });
}

/* SCROLL */

function scrollToSection(id) {
  document.getElementById(id).scrollIntoView({
    behavior: "smooth"
  });
}

/* MUSIC CONTROL 🎶 */

function toggleMusic() {
  const music = document.getElementById("birthdayMusic");
  const button = document.getElementById("musicButton");

  if (music.paused) {
    music.play().then(() => {
      button.innerText = "♫ Music ON";
    }).catch(() => {
      button.innerText = "♫ Tap for Music";
    });
  } else {
    music.pause();
    button.innerText = "♫ Music OFF";
  }
}

/* ROAST GENERATOR 😂 */

const roasts = [
  "Tumhari harkatein dekh kar cake bhi sharma gaya 😂",
  "Nakhre 1000, patience 0, drama unlimited! 😭",
  "Birthday girl hai ya walking talking headache? 😂❤️",
  "Itni pagal ho lekin phir bhi cute ho, unfair! 💗",
  "Allah tumhein akal de... aur thori si tameez bhi. 🤣",
  "Tumhara drama Netflix series se bhi lamba hai 😂",
  "Cute toh ho lekin dimagh ka software update chahiye 😭"
];

function roastMe() {
  const random = Math.floor(Math.random() * roasts.length);

  document.getElementById("roastResult").innerText =
    roasts[random];
}

/* SECRET LOVE LETTER 💌 */

const letterContent =
`Hey, Ganda Insan 😂❤️

Jokes aside, today is your special day.
And I genuinely hope it brings you the happiness
you deserve.

Allah tumhari zindagi mein hamesha khushiyan,
sukoon aur mohabbat rakhe.
Tumhari har dua qabool ho aur tumhara har
aane wala din aaj se bhi zyada beautiful ho.

You are annoying, crazy and full of drama...
but you are also someone worth celebrating. ❤️

Keep smiling. Keep shining.
And never stop being your wonderfully crazy self.

Happy Birthday once again! 🎂💗`;

function openLetter() {
  const letter = document.getElementById("letter");
  const text = document.getElementById("letterText");

  letter.classList.remove("hidden");

  if (text.dataset.typed === "yes") {
    return;
  }

  text.dataset.typed = "yes";
  text.innerText = "";

  let index = 0;

  function typeWriter() {
    if (index < letterContent.length) {
      text.innerText += letterContent.charAt(index);
      index++;

      setTimeout(typeWriter, 32);
    }
  }

  typeWriter();
}

/* BIRTHDAY QUIZ 😜 */

function quizAnswer(answer) {
  const result = document.getElementById("quizResult");

  if (answer === 1) {
    result.innerText =
      "Correct 😂❤️ Ganda Insan herself! Happy Birthday!";
  } else {
    result.innerText =
      "Wrong answer! 😂 The correct answer is Ganda Insan ❤️";
  }

  createHearts(12);
}

/* BIRTHDAY MAGIC ✨ */

function birthdayMagic() {
  document.getElementById("finalMessage").innerHTML =
    "🎉 HAPPY BIRTHDAY 🎉<br>" +
    "Ganda Insan 😂❤️<br>" +
    "<small>May all your wishes come true ✨</small>";

  createHearts(45);
  createConfetti(70);
}

/* FLOATING HEARTS ❤️ */

function createHearts(count) {
  const container = document.getElementById("particles");

  for (let i = 0; i < count; i++) {
    const heart = document.createElement("div");

    heart.className = "float-heart";

    const emojis = [
      "💗", "💕", "💖", "✨", "🌸", "💘"
    ];

    heart.innerText =
      emojis[Math.floor(Math.random() * emojis.length)];

    heart.style.left = Math.random() * 100 + "%";
    heart.style.fontSize =
      (15 + Math.random() * 25) + "px";

    heart.style.animationDuration =
      (4 + Math.random() * 5) + "s";

    container.appendChild(heart);

    setTimeout(() => heart.remove(), 9500);
  }
}

/* CONFETTI 🎉 */

function createConfetti(count) {
  const container = document.getElementById("confetti");

  const colors = [
    "#ff69a8",
    "#a78bfa",
    "#ffd166",
    "#ffffff",
    "#f472b6"
  ];

  for (let i = 0; i < count; i++) {
    const piece = document.createElement("div");

    piece.className = "confetti-piece";

    piece.style.left = Math.random() * 100 + "%";

    piece.style.width =
      (5 + Math.random() * 9) + "px";

    piece.style.height =
      (8 + Math.random() * 12) + "px";

    piece.style.background =
      colors[Math.floor(Math.random() * colors.length)];

    piece.style.animationDuration =
      (3 + Math.random() * 4) + "s";

    container.appendChild(piece);

    setTimeout(() => piece.remove(), 7500);
  }
}

/* INITIAL SPARKLES ✨ */

function ambientSparkles() {
  const container = document.getElementById("particles");

  for (let i = 0; i < 12; i++) {
    const sparkle = document.createElement("div");

    sparkle.innerText = "✦";

    sparkle.style.position = "absolute";
    sparkle.style.left = Math.random() * 100 + "%";
    sparkle.style.top = Math.random() * 100 + "%";
    sparkle.style.color = "#d88fc9";
    sparkle.style.opacity = ".5";
    sparkle.style.animation = "heartbeat 3s infinite";

    container.appendChild(sparkle);
  }
}

ambientSparkles();

