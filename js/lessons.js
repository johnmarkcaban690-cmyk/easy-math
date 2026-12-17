
document.addEventListener("DOMContentLoaded", () => {

    const lessonButtons = document.querySelectorAll(".lesson-read");

    const lessons = {
        "Addition": {
            title: "Addition",
            explanation: "Addition means combining two or more numbers to find their total.",
            example: "For example, five plus three equals eight."
        },
        "Subtraction": {
            title: "Subtraction",
            explanation: "Subtraction means taking one number away from another.",
            example: "For example, nine minus four equals five."
        },
        "Multiplication": {
            title: "Multiplication",
            explanation: "Multiplication is repeated addition of equal groups.",
            example: "For example, four times three equals twelve."
        },
        "Division": {
            title: "Division",
            explanation: "Division means sharing a number into equal groups.",
            example: "For example, twelve divided by three equals four."
        }
    };

    lessonButtons.forEach(button => {
        button.addEventListener("click", () => {

            const card = button.closest(".content-card");
            const title = card.querySelector("h3").textContent.trim();
            const lesson = lessons[title];

            if (!lesson) return;

            const message =
                lesson.title + ". " +
                lesson.explanation + " " +
                lesson.example;

            if (typeof VoiceAssistant !== "undefined") {
                VoiceAssistant.speak(message);
            }

            Progress.completeLesson(title);

            button.textContent = "✓ Lesson Completed";
            button.disabled = true;
        });
    });

    // Restore completed lesson buttons
    const saved = Progress.getData();

    lessonButtons.forEach(button => {
        const card = button.closest(".content-card");
        const title = card.querySelector("h3").textContent.trim();

        if (saved.completedLessons.includes(title)) {
            button.textContent = "✓ Lesson Completed";
            button.disabled = true;
        }
    });

});
