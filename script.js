const questions = [
    {
        question: "What does HTML stand for?",
        options: ["Hyper Text Markup Language", "High-level Text Markup Language", "Hyperlink and Text Markup Language", "Home Tool Markup Language"],
        answer: "Hyper Text Markup Language"
    },
    {
        question: "Which of the following is a JavaScript framework?",
        options: ["Django", "React", "Flask", "Laravel"],
        answer: "React"
    },
    {
        question: "Which CSS property is used to change the text color of an element?",
        options: ["font-color", "text-color", "color", "fgcolor"],
        answer: "color"
    },
    {
        question: "What is the correct way to declare a JavaScript variable?",
        options: ["var carName;", "variable carName;", "v carName;", "variable = carName;"],
        answer: "var carName;"
    }
];

const quizQuestion = document.getElementById('quiz-question');
const quizOptions = document.getElementById('quiz-options');
const nextButton = document.getElementById('next-button');
const feedbackDiv = document.getElementById('feedback');
const quizContainer = document.querySelector('.quiz-container');
const resultContainer = document.getElementById('result-container');
const finalScore = document.getElementById('final-score');
const highScoreDisplay = document.getElementById('high-score');
const restartButton = document.getElementById('restart-button');

let currentQuestionIndex = 0;
let score = 0;
let answered = false;

function loadQuestion() {
    answered = false;
    const currentQuestion = questions[currentQuestionIndex];
    quizQuestion.textContent = currentQuestion.question;
    quizOptions.innerHTML = '';
    feedbackDiv.textContent = '';
    nextButton.style.display = 'none';

    currentQuestion.options.forEach(option => {
        const button = document.createElement('button');
        button.textContent = option;
        button.classList.add('option-button');
        button.addEventListener('click', () => selectAnswer(option, currentQuestion.answer, button));
        quizOptions.appendChild(button);
    });
}

function selectAnswer(selectedOption, correctAnswer, button) {
    if (answered) return;
    answered = true;

    if (selectedOption === correctAnswer) {
        score++;
        button.classList.add('correct');
        feedbackDiv.textContent = "Correct!";
    } else {
        button.classList.add('incorrect');
        feedbackDiv.textContent = `Incorrect. The correct answer was: ${correctAnswer}`;
        // Highlight the correct answer
        Array.from(quizOptions.children).forEach(btn => {
            if (btn.textContent === correctAnswer) {
                btn.classList.add('correct');
            }
        });
    }
    nextButton.style.display = 'block';
}

function showResult() {
    quizContainer.style.display = 'none';
    resultContainer.style.display = 'block';
    finalScore.textContent = `You scored ${score} out of ${questions.length}!`;
    updateHighScore();
}

function updateHighScore() {
    const highScore = localStorage.getItem('quizHighScore') || 0;
    if (score > highScore) {
        localStorage.setItem('quizHighScore', score);
        highScoreDisplay.textContent = `New High Score: ${score}!`;
    } else {
        highScoreDisplay.textContent = `High Score: ${highScore}`;
    }
}

nextButton.addEventListener('click', () => {
    currentQuestionIndex++;
    if (currentQuestionIndex < questions.length) {
        loadQuestion();
    } else {
        showResult();
    }
});

restartButton.addEventListener('click', () => {
    currentQuestionIndex = 0;
    score = 0;
    quizContainer.style.display = 'block';
    resultContainer.style.display = 'none';
    loadQuestion();
});

// Initial load
loadQuestion();