
const Progress = {
    storageKey: "easyMathProgress",

    getData() {
        const saved = localStorage.getItem(this.storageKey);

        if (saved) {
            try {
                return JSON.parse(saved);
            } catch (error) {
                console.error("Unable to read progress:", error);
            }
        }

        return {
            completedLessons: [],
            exercisesCompleted: 0,
            correctAnswers: 0,
            totalQuestions: 0,
            scores: [],
            activities: []
        };
    },

    saveData(data) {
        localStorage.setItem(this.storageKey, JSON.stringify(data));
        this.updateDashboard();
    },

    completeLesson(lessonName) {
        const data = this.getData();

        if (!data.completedLessons.includes(lessonName)) {
            data.completedLessons.push(lessonName);
            this.addActivity(data, "Completed lesson: " + lessonName);
        }

        this.saveData(data);
    },

    saveQuiz(correct, total, operation, difficulty) {
        const data = this.getData();

        data.exercisesCompleted += 1;
        data.correctAnswers += correct;
        data.totalQuestions += total;

        const percentage = total > 0
            ? Math.round((correct / total) * 100)
            : 0;

        data.scores.push(percentage);

        this.addActivity(
            data,
            `${operation} exercise (${difficulty}): ${correct}/${total} correct`
        );

        this.saveData(data);
    },

    addActivity(data, message) {
        data.activities.unshift({
            message,
            date: new Date().toLocaleString()
        });

        data.activities = data.activities.slice(0, 30);
    },

    getAverage() {
        const data = this.getData();

        if (data.scores.length === 0) return 0;

        const total = data.scores.reduce((sum, score) => sum + score, 0);

        return Math.round(total / data.scores.length);
    },

    updateDashboard() {
        const data = this.getData();
        const average = this.getAverage();

        const values = {
            "lesson-stat": data.completedLessons.length,
            "exercise-stat": data.exercisesCompleted,
            "correct-stat": data.correctAnswers,
            "average-stat": average + "%",
            "progress-lessons": data.completedLessons.length,
            "progress-exercises": data.exercisesCompleted,
            "progress-correct": data.correctAnswers,
            "progress-average": average + "%"
        };

        Object.entries(values).forEach(([id, value]) => {
            const element = document.getElementById(id);

            if (element) {
                element.textContent = value;
            }
        });

        this.displayActivities("recent-activity");
        this.displayActivities("activity-history");
    },

    displayActivities(elementId) {
        const element = document.getElementById(elementId);
        if (!element) return;

        const data = this.getData();

        if (data.activities.length === 0) {
            element.textContent = "No recorded activities yet.";
            return;
        }

        element.innerHTML = "";

        data.activities.forEach(activity => {
            const item = document.createElement("div");
            item.style.padding = "12px 0";
            item.style.borderBottom = "1px solid #e2e8f0";

            const message = document.createElement("p");
            message.textContent = activity.message;

            const date = document.createElement("small");
            date.textContent = activity.date;
            date.style.color = "#64748b";

            item.append(message, date);
            element.appendChild(item);
        });
    },

    reset() {
        localStorage.removeItem(this.storageKey);
        this.updateDashboard();
    }
};

document.addEventListener("DOMContentLoaded", () => {
    Progress.updateDashboard();
});
