const questions = [
  {
    question: "Que signifie HTML ?",
    reponses: ["HyperText Markup Language", "High Tech Modern Language", "Home Tool Markup Language", "Hyper Transfer Mail Language"],
    bonneReponse: 0
  },
  {
    question: "Quel langage sert à donner du style à une page ?",
    reponses: ["HTML", "CSS", "SQL", "Python"],
    bonneReponse: 1
  },
  {
    question: "Quelle balise crée un bouton ?",
    reponses: ["<link>", "<div>", "<button>", "<p>"],
    bonneReponse: 2
  },
  {
    question: "Quel langage rend une page interactive ?",
    reponses: ["CSS", "HTML", "XML", "JavaScript"],
    bonneReponse: 3
  },
  {
    question: "Quelle balise affiche le titre principal ?",
    reponses: ["<h1>", "<h6>", "<title>", "<head>"],
    bonneReponse: 0
  }
];

let indexActuel = 0;
let score = 0;
let tempsRestant = 15;
let chrono;
const reponsesUtilisateur = [];

const progression = document.getElementById("progression");
const minuteur = document.getElementById("minuteur");
const titreQuestion = document.getElementById("question");
const zoneReponses = document.getElementById("reponses");
const boutons = document.querySelectorAll(".reponse");
const feedback = document.getElementById("feedback");
const boutonSuivant = document.getElementById("suivant");
const boutonRecommencer = document.getElementById("recommencer");

function demarrerMinuteur() {
  clearInterval(chrono);
  tempsRestant = 15;
  minuteur.textContent = `⏱️ ${tempsRestant} s`;

  chrono = setInterval(() => {
    tempsRestant--;
    minuteur.textContent = `⏱️ ${tempsRestant} s`;

    if (tempsRestant === 0) {
      verifierReponse(null);
    }
  }, 1000);
}

function afficherQuestion() {
  const q = questions[indexActuel];
  progression.textContent = `Question ${indexActuel + 1} sur ${questions.length}`;
  titreQuestion.textContent = q.question;

  boutons.forEach((bouton, i) => {
    bouton.textContent = q.reponses[i];
    bouton.classList.remove("correcte", "incorrecte");
    bouton.disabled = false;
  });

  feedback.textContent = "";
  boutonSuivant.disabled = true;
  demarrerMinuteur();
}

function verifierReponse(choix) {
  clearInterval(chrono);
  const bonne = questions[indexActuel].bonneReponse;
  reponsesUtilisateur.push(choix);

  boutons.forEach((bouton) => {
    bouton.disabled = true;
  });
  boutons[bonne].classList.add("correcte");

  if (choix === bonne) {
    score++;
    feedback.textContent = "✅ Bonne réponse !";
  } else if (choix === null) {
    feedback.textContent = "⌛ Temps écoulé ! La bonne réponse est en vert.";
  } else {
    boutons[choix].classList.add("incorrecte");
    feedback.textContent = "❌ Mauvaise réponse. La bonne réponse est en vert.";
  }

  boutonSuivant.disabled = false;
}

boutons.forEach((bouton, i) => {
  bouton.addEventListener("click", () => verifierReponse(i));
});

boutonSuivant.addEventListener("click", () => {
  indexActuel++;

  if (indexActuel < questions.length) {
    afficherQuestion();
  } else {
    progression.textContent = "Quiz terminé !";
    minuteur.textContent = "";
    titreQuestion.textContent = `Ton score : ${score} sur ${questions.length}`;
    feedback.textContent = score === questions.length ? "Parfait, bravo !" : "Continue à t'entraîner !";
    zoneReponses.hidden = true;
    boutonSuivant.hidden = true;
    boutonRecommencer.hidden = false;
  }
});

boutonRecommencer.addEventListener("click", () => {
  indexActuel = 0;
  score = 0;
  reponsesUtilisateur.length = 0;
  zoneReponses.hidden = false;
  boutonSuivant.hidden = false;
  boutonRecommencer.hidden = true;
  afficherQuestion();
});

afficherQuestion();