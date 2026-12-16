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
let choixActuel = null;
const reponsesUtilisateur = [];

const progression = document.getElementById("progression");
const titreQuestion = document.getElementById("question");
const zoneReponses = document.getElementById("reponses");
const boutons = document.querySelectorAll(".reponse");
const boutonSuivant = document.getElementById("suivant");

function afficherQuestion() {
  const q = questions[indexActuel];
  progression.textContent = `Question ${indexActuel + 1} sur ${questions.length}`;
  titreQuestion.textContent = q.question;

  boutons.forEach((bouton, i) => {
    bouton.textContent = q.reponses[i];
    bouton.classList.remove("choisie");
  });

  choixActuel = null;
  boutonSuivant.disabled = true;
}

boutons.forEach((bouton, i) => {
  bouton.addEventListener("click", () => {
    boutons.forEach((b) => b.classList.remove("choisie"));
    bouton.classList.add("choisie");
    choixActuel = i;
    boutonSuivant.disabled = false;
  });
});

boutonSuivant.addEventListener("click", () => {
  reponsesUtilisateur.push(choixActuel);
  indexActuel++;

  if (indexActuel < questions.length) {
    afficherQuestion();
  } else {
    progression.textContent = "Quiz terminé !";
    titreQuestion.textContent = `Tu as répondu aux ${reponsesUtilisateur.length} questions.`;
    zoneReponses.hidden = true;
    boutonSuivant.hidden = true;
  }
});

afficherQuestion();