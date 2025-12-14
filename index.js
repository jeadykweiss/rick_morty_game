const clouds = document.querySelectorAll(".cloud");
const scoreBoard = document.querySelector(".score");
const heads = document.querySelectorAll(".head");
let lastCloud;

let score = 0;

// Commencer le jeu
const mortyPlay = document.getElementById("morty-play");
if (mortyPlay) {
  // On vérifie qu'on a bien un élément avec l'id "morty-play"
  mortyPlay.addEventListener("click", function () {
    typeWriter1();
    typeWriter2();
    typeWriter3();
    myClick();
  });
}

function myClick() {
  for (let i = 1; i <= 3; i++) {
    const element = document.getElementById("demo" + i);
    if (element) {
      element.addEventListener("click", () => {
        for (let j = 1; j <= 3; j++) {
          const targetElement = document.getElementById("demo" + j);
          if (targetElement) {
            targetElement.style.display = "none";
          }
        }
      });
    }
  }
}

/* NIVEAUX */

const speed = 50;

let i = 0;

const text1 = "NOVICE";

function typeWriter1() {
  const demo1 = document.getElementById("demo1");
  if (demo1 && i < text1.length) {
    demo1.innerHTML += text1.charAt(i);
    i++;
    setTimeout(typeWriter1, speed);
  }
}

let j = 0;

const text2 = "APPRENTI";

function typeWriter2() {
  const demo2 = document.getElementById("demo2");
  if (demo2 && j < text2.length) {
    demo2.innerHTML += text2.charAt(j);
    j++;
    setTimeout(typeWriter2, speed);
  }
}

let k = 0;

const text3 = "EXPERT";

function typeWriter3() {
  const demo3 = document.getElementById("demo3");
  if (demo3 && k < text3.length) {
    demo3.innerHTML += text3.charAt(k);
    k++;
    setTimeout(typeWriter3, speed);
  }
}

function randomTime(min, max) {
  return Math.round(Math.random() * (max - min) + min); // retourne bien une valeur arrondi de l'intervalle [min;max[
}

// fonction pour slectionner un nuage
function randomCloud(clouds) {
  const indexCloud = Math.floor(Math.random() * clouds.length);
  const cloudSelected = clouds[indexCloud];

  if (cloudSelected === lastCloud) {
    return randomCloud(clouds);
  }

  lastCloud = cloudSelected;

  return cloudSelected;
}

heads.forEach((head) => head.addEventListener("click", playerScore));

// fonction pour incrémenter le score
function playerScore(event) {
  if (!event.isTrusted) return;
  score++;
  this.classList.remove("up");
  if (scoreBoard) scoreBoard.textContent = score.toString();
}

// Bouton pour rejouer une fois la partie terminée
function addReplayButton() {
  // Création du bouton
  const replayButton = document.createElement("button");
  replayButton.textContent = "Rejouer";

  // Définition de l'action du bouton
  replayButton.onclick = () => {
    // Réinitialisation des niveaux
    for (let i = 1; i <= 3; i++) {
      const level = document.getElementById("demo" + i);
      if (level) {
        level.style.display = "inline"; // Réaffiche le niveau
        level.innerHTML = ""; // Vide le contenu du niveau
      }
    }

    // Réinitialisation des compteurs de l'effet machine à écrire
    i = 0; // Compteur pour NOVICE
    j = 0; // Compteur pour APPRENTI
    k = 0; // Compteur pour EXPERT

    // Suppression du bouton rejouer
    replayButton.remove();

    // Réinitialisation du score
    if (scoreBoard) scoreBoard.textContent = "0";
  };

  // Ajout du bouton dans le DOM
  if (scoreBoard && scoreBoard.parentNode) {
    scoreBoard.parentNode.appendChild(replayButton);
  }
}

function startGame1() {
  if (scoreBoard) {
    scoreBoard.textContent = "0";
  }
  score = 0;
  let stillGame = true; // true = le jeu continue

  showHead();

  setTimeout(() => {
    stillGame = false; // condition d'arrêt du jeu
    setTimeout(() => {
      if (scoreBoard) {
        scoreBoard.textContent = "end";
        addReplayButton();
      }
    }, 2500);
  }, 10000);

  function showHead() {
    const time = randomTime(600, 1000);
    const cloud = randomCloud(clouds);
    cloud.classList.add("up");
    setTimeout(() => {
      // Si le jeu continue, on affiche une nouvelle tête: récursivité
      if (stillGame) showHead();

      // le temps est écoulé, donc la fonction ne s'appelle plus, on retire la classe up du nuage
      cloud.classList.remove("up");
    }, time);
  }
}

function startGame2() {
  if (scoreBoard) scoreBoard.textContent = "0";
  score = 0;
  let stillGame = true; // true = le jeu continue

  showHead();

  setTimeout(() => {
    stillGame = false; // condition d'arrêt du jeu
    setTimeout(() => {
      if (scoreBoard) {
        scoreBoard.textContent = "end";
        addReplayButton();
      }
    }, 2500);
  }, 10000);

  function showHead() {
    const time = randomTime(500, 800);
    const cloud = randomCloud(clouds);
    cloud.classList.add("up");
    setTimeout(() => {
      if (stillGame) showHead(); // Si le jeu continue, on affiche une nouvelle tête: récursivité
      cloud.classList.remove("up");
    }, time);
  }
}

function startGame3() {
  if (scoreBoard) scoreBoard.textContent = "0";
  score = 0;
  let stillGame = true; // true = le jeu continue

  showHead();

  setTimeout(() => {
    stillGame = false; // condition d'arrêt du jeu
    setTimeout(() => {
      if (scoreBoard) {
        scoreBoard.textContent = "end";
        addReplayButton();
      }
    }, 2500);
  }, 10000);

  function showHead() {
    const time = randomTime(300, 500);
    const cloud = randomCloud(clouds);
    cloud.classList.add("up");
    setTimeout(() => {
      if (stillGame) showHead(); // Si le jeu continue, on affiche une nouvelle tête: récursivité
      cloud.classList.remove("up");
    }, time);
  }
}
