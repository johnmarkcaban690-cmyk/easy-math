
document.addEventListener("DOMContentLoaded", () => {
    const firstNumber = document.getElementById("number-one");
    const secondNumber = document.getElementById("number-two");
    const operation = document.getElementById("math-operation");
    const answer = document.getElementById("answer");
    const solution = document.getElementById("solution");

    const calculateButton = document.getElementById("calculate-btn");
    const clearButton = document.getElementById("clear-calculator");
    const readButton = document.getElementById("read-answer");

    let currentAnswer = null;

    function calculate() {
        const aValue = firstNumber.value;
        const bValue = secondNumber.value;

        if (aValue.trim() === "" || bValue.trim() === "") {
            answer.textContent = "Please enter both numbers.";
            solution.textContent = "Enter two numbers to continue.";
            currentAnswer = null;
            return;
        }

        const a = Number(aValue);
        const b = Number(bValue);
        const selectedOperation = operation.value;

        if (!Number.isFinite(a) || !Number.isFinite(b)) {
            answer.textContent = "Invalid numbers";
            solution.textContent = "Please enter valid numbers.";
            currentAnswer = null;
            return;
        }

        if (selectedOperation === "divide" && b === 0) {
            answer.textContent = "Cannot divide by zero";
            solution.textContent = "Division by zero is not allowed.";
            currentAnswer = null;
            return;
        }

        let result;
        let explanation = "";

        switch (selectedOperation) {
            case "add":
                result = a + b;
                explanation =
                    `Step 1: Write the numbers: ${a} + ${b}\n` +
                    `Step 2: Combine the two numbers.\n` +
                    `Step 3: ${a} + ${b} = ${result}`;
                break;

            case "subtract":
                result = a - b;
                explanation =
                    `Step 1: Write the numbers: ${a} - ${b}\n` +
                    `Step 2: Subtract ${b} from ${a}.\n` +
                    `Step 3: ${a} - ${b} = ${result}`;
                break;

            case "multiply":
                result = a * b;
                explanation =
                    `Step 1: Write the numbers: ${a} × ${b}\n` +
                    `Step 2: Multiply ${a} by ${b}.\n` +
                    `Step 3: ${a} × ${b} = ${result}`;
                break;

            case "divide":
                result = a / b;
                explanation =
                    `Step 1: Write the numbers: ${a} ÷ ${b}\n` +
                    `Step 2: Divide ${a} by ${b}.\n` +
                    `Step 3: ${a} ÷ ${b} = ${result}`;
                break;
        }

        currentAnswer = result;

        const formattedResult = Number(result.toPrecision(10)).toString();

        answer.textContent = formattedResult;
        solution.textContent = explanation.replace(
            /-?\d+(?:\.\d+)?/g,
            match => match
        );

        answer.dataset.value = formattedResult;
    }

    function clearCalculator() {
        firstNumber.value = "";
        secondNumber.value = "";
        operation.value = "add";
        answer.textContent = "0";
        solution.textContent = "Enter your numbers to see the solution.";
        currentAnswer = null;
    }

    function readAnswer() {
        if (currentAnswer === null) {
            alert("Please calculate an answer first.");
            return;
        }

        if (typeof VoiceAssistant !== "undefined") {
            VoiceAssistant.readAnswer(
                Number(currentAnswer.toPrecision(10))
            );
        } else {
            alert("Voice assistance is not available.");
        }
    }

    calculateButton.addEventListener("click", calculate);
    clearButton.addEventListener("click", clearCalculator);
    readButton.addEventListener("click", readAnswer);
});
