// Array of quiz questions (minimum 5 as required)
const quizQuestions = [
    {
        question: "What is the capital of India?",
        answer: "delhi"
    },
    {
        question: "Which planet is known as the Red Planet?",
        answer: "mars"
    },
    {
        question: "What is 5 + 7?",
        answer: "12"
    },
    {
        question: "Who wrote the Ramayana?",
        answer: "valmiki"
    },
    {
        question: "Which gas do plants inhale for photosynthesis?",
        answer: "carbon dioxide"
    }
];

// Function to run the quiz
function runQuiz() {
    let score = 0; // score initialization

    for (let i = 0; i < quizQuestions.length; i++) {
        let userInput = prompt(quizQuestions[i].question);

        // Check if user pressed cancel
        if (userInput === null) {
            alert("Quiz cancelled!");
            return;
        }

        // Normalize input
        userInput = userInput.toLowerCase().trim();

        // Compare answer
        if (userInput === quizQuestions[i].answer) {
            alert("Correct! 🎉");
            score++;
        } else {
            alert("Wrong! The correct answer is: " + quizQuestions[i].answer);
        }
    }

    // Final score display
    alert("Quiz complete! Your score is " + score + " out of " + quizQuestions.length);
}

// Run the quiz
runQuiz();
