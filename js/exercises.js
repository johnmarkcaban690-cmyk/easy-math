
document.addEventListener("DOMContentLoaded", () => {
    const operationSelect = document.getElementById("exercise-operation");
    const difficultySelect = document.getElementById("exercise-difficulty");
    const startButton = document.getElementById("start-exercise");

    const quizArea = document.getElementById("quiz-area");
    const questionProgress = document.getElementById("question-progress");
    const quizQuestion = document.getElementById("quiz-question");
    const quizOptions = document.getElementById("quiz-options");
    const quizFeedback = document.getElementById("quiz-feedback");
    const nextButton = document.getElementById("next-question");
    const quizResult = document.getElementById("quiz-result");

    if (!startButton || !quizArea) return;

    let questions = [];
    let currentQuestion = 0;
    let score = 0;
    let answered = false;
    let currentOperation = "mixed";
    let currentDifficulty = "easy";
    let quizSaved = false;

    const symbols = {
        addition: "+",
        subtraction: "−",
        multiplication: "×",
        division: "÷"
    };

    const operationNames = {
        addition: "Addition",
        subtraction: "Subtraction",
        multiplication: "Multiplication",
        division: "Division"
    };

    function randomNumber(min, max) {
        return Math.floor(Math.random() * (max - min + 1)) + min;
    }

    function getRange() {
        if (currentDifficulty === "easy") {
            return { min: 1, max: 10 };
        }

        if (currentDifficulty === "medium") {
            return { min: 5, max: 30 };
        }

        return { min: 10, max: 100 };
    }

    function getRandomOperation() {
        if (currentOperation !== "mixed") {
            return currentOperation;
        }

        const operations = [
            "addition",
            "subtraction",
            "multiplication",
            "division"
        ];

        return operations[randomNumber(0, operations.length - 1)];
    }

    function createQuestion() {
        const range = getRange();
        const operation = getRandomOperation();

        let a = randomNumber(range.min, range.max);
        let b = randomNumber(range.min, range.max);
        let answer;
        let explanation;

        switch (operation) {
            case "addition":
                answer = a + b;
                explanation = `${a} + ${b} = ${answer}`;
                break;

            case "subtraction":
                if (b > a) [a, b] = [b, a];
                answer = a - b;
                explanation = `${a} - ${b} = ${answer}`;
                break;

            case "multiplication":
                if (currentDifficulty === "easy") {
                    a = randomNumber(1, 10);
                    b = randomNumber(1, 10);
                } else if (currentDifficulty === "medium") {
                    a = randomNumber(2, 15);
                    b = randomNumber(2, 15);
                }

                answer = a * b;
                explanation = `${a} × ${b} = ${answer}`;
                break;

            case "division":
                b = randomNumber(1, Math.min(range.max, 12));
                answer = randomNumber(1, Math.min(range.max, 12));
                a = b * answer;
                explanation = `${a} ÷ ${b} = ${answer}`;
                break;
        }

        return {
            a,
            b,
            answer,
            operation,
            explanation
        };
    }

    function createChoices(correctAnswer) {
        const choices = new Set([correctAnswer]);

        while (choices.size < 4) {
            const offset = randomNumber(1, 10);
            const direction = Math.random() < 0.5 ? -1 : 1;
            const wrongAnswer = Math.max(
                0,
                correctAnswer + (offset * direction)
            );

            choices.add(wrongAnswer);
        }

        return Array.from(choices).sort(() => Math.random() - 0.5);
    }

    function startQuiz() {
        currentOperation = operationSelect.value;
        currentDifficulty = difficultySelect.value;

        questions = Array.from({ length: 10 }, () => createQuestion());

        currentQuestion = 0;
        score = 0;
        answered = false;
        quizSaved = false;

        quizResult.textContent = "";
        quizResult.style.display = "none";
        quizArea.style.display = "block";

        showQuestion();
    }

    function showQuestion() {
        if (currentQuestion >= questions.length) {
            finishQuiz();
            return;
        }

        answered = false;

        const question = questions[currentQuestion];

        questionProgress.textContent =
            `Question ${currentQuestion + 1} of ${questions.length}`;

        quizQuestion.textContent =
            `${question.a} ${symbols[question.operation]} ${question.b} = ?`;

        quizOptions.textContent = "";
        quizFeedback.textContent = "";
        quizFeedback.className = "";

        nextButton.style.display = "none";

        const choices = createChoices(question.answer);

        choices.forEach(choice => {
            const button = document.createElement("button");
            button.type = "button";
            button.className = "quiz-option";
            button.textContent = choice;

            button.addEventListener("click", () => {
                checkAnswer(choice, button);
            });

            quizOptions.appendChild(button);
        });
    }

    function checkAnswer(selectedAnswer, selectedButton) {
        if (answered) return;

        answered = true;

        const question = questions[currentQuestion];
        const optionButtons = quizOptions.querySelectorAll("button");

        optionButtons.forEach(button => {
            button.disabled = true;

            if (Number(button.textContent) === question.answer) {
                button.classList.add("correct");
            }
        });

        if (selectedAnswer === question.answer) {
            score++;
            quizFeedback.textContent = "Correct! Great job!";
            quizFeedback.className = "correct-feedback";
        } else {
            selectedButton.classList.add("incorrect");
            quizFeedback.textContent =
                `Incorrect. The correct answer is ${question.answer}.`;
            quizFeedback.className = "incorrect-feedback";
        }

        const explanation = document.createElement("p");
        explanation.textContent = `Explanation: ${question.explanation}`;
        quizFeedback.appendChild(explanation);

        if (window.VoiceAssistant && VoiceAssistant.enabled) {
            VoiceAssistant.speak(quizFeedback.textContent);
        }

        nextButton.textContent =
            currentQuestion === questions.length - 1
                ? "See Results"
                : "Next Question";

        nextButton.style.display = "inline-block";
    }

    function finishQuiz() {
        quizArea.style.display = "none";
        quizResult.style.display = "block";

        const percentage = Math.round((score / questions.length) * 100);

        quizResult.textContent =
            `Quiz Completed! You scored ${score} out of ${questions.length} (${percentage}%).`;

        if (!quizSaved && window.Progress) {
            Progress.saveQuiz(
                score,
                questions.length,
                currentOperation,
                currentDifficulty
            );

            quizSaved = true;
        }

        const retryButton = document.createElement("button");
        retryButton.type = "button";
        retryButton.className = "primary-button";
        retryButton.textContent = "Try Again";
        retryButton.addEventListener("click", startQuiz);

        quizResult.appendChild(document.createElement("br"));
        quizResult.appendChild(retryButton);
    }

    startButton.addEventListener("click", startQuiz);

    nextButton.addEventListener("click", () => {
        if (!answered) return;

        currentQuestion++;
        showQuestion();
    });
});
