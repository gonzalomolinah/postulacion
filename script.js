document.documentElement.classList.add("js");

const revealables = document.querySelectorAll(".reveal");

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        revealObserver.unobserve(entry.target);
      }
    });
  },
  {
    threshold: 0.18,
  },
);

revealables.forEach((node) => revealObserver.observe(node));

const thoughts = document.querySelectorAll(".thought");
let activeThought = 0;

if (thoughts.length > 1) {
  window.setInterval(() => {
    thoughts[activeThought].classList.remove("thought--active");
    activeThought = (activeThought + 1) % thoughts.length;
    thoughts[activeThought].classList.add("thought--active");
  }, 3600);
}

const voteButton = document.getElementById("voteButton");
const approvalStamp = document.getElementById("approvalStamp");
let confettiLocked = false;

function launchConfetti() {
  if (confettiLocked) return;
  confettiLocked = true;

  const colors = ["#e0bc66", "#f5ecd8", "#8fb58e", "#a84c2b"];

  for (let index = 0; index < 28; index += 1) {
    const piece = document.createElement("span");
    piece.className = "confetti";
    piece.style.left = `${Math.random() * 100}vw`;
    piece.style.background = colors[index % colors.length];
    piece.style.setProperty("--drift", `${(Math.random() - 0.5) * 180}px`);
    piece.style.setProperty("--rotation", `${Math.random() * 720 - 360}deg`);
    piece.style.animationDelay = `${Math.random() * 220}ms`;
    document.body.appendChild(piece);

    window.setTimeout(() => {
      piece.remove();
    }, 1800);
  }

  window.setTimeout(() => {
    confettiLocked = false;
  }, 1600);
}

if (voteButton && approvalStamp) {
  voteButton.addEventListener("click", () => {
    approvalStamp.classList.add("stamp--visible");
    approvalStamp.querySelector("span").textContent =
      "Aprobado por aclamación popular*";
    voteButton.textContent = "Candidatura aprobada";
    launchConfetti();
  });
}
