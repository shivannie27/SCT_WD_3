// Quiz Questions

const questions = [
    {
        question: "Which language is primarily used to structure web pages?",
        options: [
            "HTML",
            "CSS",
            "JavaScript",
            "Python"
        ],
        answer: 0
    },

    {
        question: "Which language is used to style HTML elements?",
        options: [
            "Java",
            "CSS",
            "C++",
            "SQL"
        ],
        answer: 1
    },

    {
        question: "Which language is mainly used to add interactivity to web pages?",
        options: [
            "HTML",
            "CSS",
            "JavaScript",
            "XML"
        ],
        answer: 2
    },

    {
        question: "Which HTML tag is used to create a hyperlink?",
        options: [
            "<link>",
            "<a>",
            "<href>",
            "<url>"
        ],
        answer: 1
    },

    {
        question: "Which CSS property is used to change text color?",
        options: [
            "font-style",
            "background",
            "color",
            "text-style"
        ],
        answer: 2
    },

    {
        question: "Which symbol is used for an ID selector in CSS?",
        options: [
            ".",
            "#",
            "*",
            "@"
        ],
        answer: 1
    },

    {
        question: "Which method is used to select an HTML element by its ID in JavaScript?",
        options: [
            "getElementById()",
            "getElement()",
            "queryId()",
            "selectId()"
        ],
        answer: 0
    },

    {
        question: "Which keyword declares a block-scoped variable in JavaScript?",
        options: [
            "var",
            "define",
            "let",
            "variable"
        ],
        answer: 2
    },

    {
        question: "What does CSS stand for?",
        options: [
            "Computer Style Sheets",
            "Creative Style System",
            "Cascading Style Sheets",
            "Colorful Style Sheets"
        ],
        answer: 2
    },

    {
        question: "Which HTML tag is used to display an image?",
        options: [
            "<image>",
            "<picture>",
            "<img>",
            "<src>"
        ],
        answer: 2
    }
];


// Get HTML Elements

const startScreen = document.getElementById("start-screen");
const quizScreen = document.getElementById("quiz-screen");
const resultScreen = document.getElementById("result-screen");

const startBtn = document.getElementById("start-btn");
const nextBtn = document.getElementById("next-btn");
const restartBtn = document.getElementById("restart-btn");

const questionElement = document.getElementById("question");
const optionsContainer = document.getElementById("options-container");

const questionNumber = document.getElementById("question-number");
const scoreDisplay = document.getElementById("score-display");
const progressBar = document.getElementById("progress-bar");

const feedback = document.getElementById("feedback");

const finalScore = document.getElementById("final-score");
const correctAnswers = document.getElementById("correct-answers");
const wrongAnswers = document.getElementById("wrong-answers");
const percentage = document.getElementById("percentage");
const resultMessage = document.getElementById("result-message");


// Quiz Variables

let currentQuestion = 0;
let score = 0;
let answered = false;


// Start Quiz

startBtn.addEventListener("click", startQuiz);

function startQuiz() {

    currentQuestion = 0;
    score = 0;
    answered = false;

    startScreen.classList.remove("active");
    resultScreen.classList.remove("active");
    quizScreen.classList.add("active");

    showQuestion();
}


// Display Question

function showQuestion() {

    answered = false;
    nextBtn.disabled = true;

    feedback.textContent = "";
    feedback.className = "feedback";

    const current = questions[currentQuestion];

    questionElement.textContent = current.question;

    questionNumber.textContent =
        `Question ${currentQuestion + 1} of ${questions.length}`;

    scoreDisplay.textContent = `Score: ${score}`;

    const progress =
        ((currentQuestion + 1) / questions.length) * 100;

    progressBar.style.width = `${progress}%`;

    optionsContainer.innerHTML = "";

    current.options.forEach((option, index) => {

        const button = document.createElement("button");

        button.classList.add("option");
        button.textContent = option;

        button.addEventListener("click", () => {
            selectAnswer(index);
        });

        optionsContainer.appendChild(button);
    });
}


// Check Answer

function selectAnswer(selectedIndex) {

    if (answered) {
        return;
    }

    answered = true;

    const current = questions[currentQuestion];
    const optionButtons =
        document.querySelectorAll(".option");

    optionButtons.forEach(button => {
        button.disabled = true;
    });

    if (selectedIndex === current.answer) {

        score++;

        optionButtons[selectedIndex].classList.add("correct");

        feedback.textContent = "Correct! Great job.";
        feedback.classList.add("correct-text");

    } else {

        optionButtons[selectedIndex].classList.add("wrong");

        optionButtons[current.answer].classList.add("correct");

        feedback.textContent =
            `Wrong! The correct answer is ${current.options[current.answer]}.`;

        feedback.classList.add("wrong-text");
    }

    scoreDisplay.textContent = `Score: ${score}`;

    nextBtn.disabled = false;
}


// Next Question

nextBtn.addEventListener("click", () => {

    currentQuestion++;

    if (currentQuestion < questions.length) {

        showQuestion();

    } else {

        showResult();
    }
});


// Show Result

function showResult() {

    quizScreen.classList.remove("active");
    resultScreen.classList.add("active");

    const totalQuestions = questions.length;

    const wrong = totalQuestions - score;

    const scorePercentage =
        Math.round((score / totalQuestions) * 100);

    finalScore.textContent = score;

    correctAnswers.textContent = score;

    wrongAnswers.textContent = wrong;

    percentage.textContent = `${scorePercentage}%`;


    if (scorePercentage === 100) {

        resultMessage.textContent =
            "Perfect Score! Outstanding!";

    } else if (scorePercentage >= 80) {

        resultMessage.textContent =
            "Excellent Work!";

    } else if (scorePercentage >= 60) {

        resultMessage.textContent =
            "Good Job! Keep Practicing!";

    } else if (scorePercentage >= 40) {

        resultMessage.textContent =
            "Not Bad! You Can Do Better!";

    } else {

        resultMessage.textContent =
            "Keep Learning and Try Again!";
    }
}


// Restart Quiz

restartBtn.addEventListener("click", startQuiz);