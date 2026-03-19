const text = document.getElementById("text");
const choices = document.getElementById("choices");
const fade = document.getElementById("fade");

const scenes = {
  start: {
    text: "You wake up on a grassy hill as the sun rises. The air is fresh, and birds sing in the distance. You see a small village below and mountains far ahead. This feels like the beginning of a journey.",
    bg: "field1.png",
    options: [
      { text: "Go to the village", next: "village" },
      { text: "Head to the mountains", next: "mountainpath" }
    ]
  },

  village: {
    text: "You arrive at the village. People are busy working. A guard stands near the gate, and a merchant calls out to travelers.",
    bg: "village1.png",
    options: [
      { text: "Talk to the guard", next: "guard" },
      { text: "Visit the merchant", next: "merchant" }
    ]
  },

  guard: {
    text: "The guard looks at you and says, 'Travelers have been going missing near the mountains. Be careful if you head there.'",
    bg: "village2.png",
    options: [
      { text: "Thank him and go to mountains", next: "mountainpath" },
      { text: "Stay in the village", next: "rest" }
    ]
  },

  merchant: {
    text: "The merchant smiles. 'Adventurer! Take this map. It might help you on your journey.' You receive a map.",
    bg: "village3.png",
    options: [
      { text: "Go to mountains", next: "mountainpath" },
      { text: "Explore village more", next: "rest" }
    ]
  },

  rest: {
    text: "You spend some time resting in the village. You feel refreshed and ready for adventure.",
    bg: "village4.png",
    options: [
      { text: "Leave for the mountains", next: "mountainpath" }
    ]
  },

  mountainpath: {
    text: "You walk toward the mountains. The path becomes steep and rocky. Along the way, you see a fork in the road.",
    bg: "mountain1.png",
    options: [
      { text: "Take the safe path", next: "safe" },
      { text: "Take the risky shortcut", next: "shortcut" }
    ]
  },

  safe: {
    text: "You take the safe path. It takes longer, but you enjoy the beautiful view of nature. You eventually reach an ancient temple.",
    bg: "mountain2.png",
    options: [
      { text: "Enter the temple", next: "temple" },
      { text: "Rest outside", next: "rest2" }
    ]
  },

  shortcut: {
    text: "You take the shortcut. The path is dangerous, and you slip… but manage to hold on. After a tough climb, you reach the same temple, tired but proud.",
    bg: "mountain3.png",
    options: [
      { text: "Enter the temple", next: "temple" },
      { text: "Catch your breath", next: "rest2" }
    ]
  },

  rest2: {
    text: "You rest for a while. The wind is calm. You feel ready to continue.",
    bg: "mountain4.png",
    options: [
      { text: "Enter the temple", next: "temple" }
    ]
  },

  temple: {
    text: "Inside the temple, you find glowing walls and ancient carvings. At the center, there is a pedestal with a shining crystal.",
    bg: "temple1.png",
    options: [
      { text: "Take the crystal", next: "crystal" },
      { text: "Leave it alone", next: "leave" }
    ]
  },

  crystal: {
    text: "You take the crystal. It glows brightly, and the temple begins to shake. But suddenly, everything becomes calm… you feel stronger.",
    bg: "temple2.png",
    options: [
      { text: "Leave the temple", next: "win" }
    ]
  },

  leave: {
    text: "You decide not to take the crystal. You leave the temple safely, wondering what power it holds.",
    bg: "temple3.png",
    options: [
      { text: "Continue your journey", next: "win" }
    ]
  },

  win: {
    text: "Your adventure has just begun. The world is wide, and many more journeys await you.",
    bg: "win3.png",
    options: [
      { text: "Play Again", next: "start" }
    ]
  }
};

// FADE FUNCTION
function fadeTransition(callback) {
  fade.style.opacity = 1;

  setTimeout(() => {
    callback();
    fade.style.opacity = 0;
  }, 500);
}

// SHOW SCENE
function showScene(sceneName) {
  const scene = scenes[sceneName];

  if (!scene) {
    text.innerText = "Scene not found 💀";
    return;
  }

  text.innerText = scene.text;
  document.body.style.backgroundImage = `url(${scene.bg})`;

  choices.innerHTML = "";

  scene.options.forEach(option => {
    const btn = document.createElement("button");
    btn.innerText = option.text;

    btn.onclick = () => {
      fadeTransition(() => showScene(option.next));
    };

    choices.appendChild(btn);
  });
}

// START GAME
showScene("start");