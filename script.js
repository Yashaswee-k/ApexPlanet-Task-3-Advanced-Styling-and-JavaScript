// Quiz Data
const quizData = [
    {
        question: "Which planet is known as the Red Planet?",
        options: ["Earth", "Mars", "Venus", "Jupiter"],
        answer: "Mars"
    },
    {
        question: "What is the capital of Japan?",
        options: ["Seoul", "Tokyo", "Beijing", "Bangkok"],
        answer: "Tokyo"
    },
    {
        question: "Who wrote 'Romeo and Juliet'?",
        options: ["William Wordsworth", "William Shakespeare", "Charles Dickens", "Jane Austen"],
        answer: "William Shakespeare"
    },
    {
        question: "What is the largest ocean on Earth?",
        options: ["Atlantic Ocean", "Indian Ocean", "Pacific Ocean", "Arctic Ocean"],
        answer: "Pacific Ocean"
    },
    {
        question: "Which gas do plants absorb during photosynthesis?",
        options: ["Oxygen", "Carbon Dioxide", "Nitrogen", "Helium"],
        answer: "Carbon Dioxide"
    }
];

let currentQuestion = 0;
let score = 0;

const questionEl = document.getElementById("question");
const optionsEl = document.getElementById("options");
const nextBtn = document.getElementById("next-btn");
const restartBtn = document.getElementById("restart-btn");

function loadQuestion() {
    const q = quizData[currentQuestion];
    questionEl.textContent = q.question;
    optionsEl.innerHTML = "";
    q.options.forEach(option => {
        const btn = document.createElement("button");
        btn.textContent = option;
        btn.addEventListener("click", () => checkAnswer(option));
        optionsEl.appendChild(btn);
    });
}

function checkAnswer(selected) {
    const correct = quizData[currentQuestion].answer;
    if (selected === correct) score++;
    nextBtn.style.display = "inline-block";
}

nextBtn.addEventListener("click", () => {
    currentQuestion++;
    if (currentQuestion < quizData.length) {
        loadQuestion();
        nextBtn.style.display = "none";
    } else {
        showScore();
    }
});

function showScore() {
    questionEl.textContent = `🎉 You scored ${score} out of ${quizData.length}! 🎉`;
    optionsEl.innerHTML = "";
    nextBtn.style.display = "none";
    restartBtn.classList.remove("hidden");
}

restartBtn.addEventListener("click", () => {
    currentQuestion = 0;
    score = 0;
    restartBtn.classList.add("hidden");
    loadQuestion();
});

// Joke Generator
const jokeBtn = document.getElementById("joke-btn");
const jokeEl = document.getElementById("joke");

jokeBtn.addEventListener("click", async () => {
    jokeEl.textContent = "Loading joke...";
    try {
        let res = await fetch("https://official-joke-api.appspot.com/random_joke");
        let data = await res.json();
        jokeEl.textContent = `${data.setup} 😂 ${data.punchline}`;
    } catch (error) {
        jokeEl.textContent = "Oops! Couldn't fetch a joke.";
    }
});

// Initialize Quiz
loadQuestion();
nextBtn.style.display = "none";
