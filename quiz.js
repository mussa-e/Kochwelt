
function showQuiz() {
    document.querySelector('.quiz-div').style.display = 'flex';
    document.querySelector(".btn-zum-quiz").style.display = "none";
    loadQuestion();
}


const questions = [
    {
        question: "Welches Land hat das Croissant erfunden?",
        answers: ["Frankreich", "Österreich", "Italien"],
        correct: 1
    },
    {
        question: "Welches Gewürz ist Hauptbestandteil von Curry?",
        answers: ["Kurkuma", "Paprika", "Zimt"],
        correct: 0
    },
    {
        question: "Was ist die Hauptzutat eines klassischen Pesto?",
        answers: ["Basilikum", "Petersilie", "Spinat"],
        correct: 0
    },
    {
        question: "Woher kommt ursprünglich die Kartoffel?",
        answers: ["Europa", "Südamerika", "Kaukasus"],
        correct: 1
    },
    {
        question: "Wo wurde Eis erfunden?",
        answers: ["Italien", "England", "Spanien"],
        correct: 1
    },
    {
        question: "Was ist nach Gewicht das teuerste Gewürz der Welt?",
        answers: ["Vanille", "Macis", "Safran"],
        correct: 2
    },
    {
        question: "Wie nennen Amerikaner eine Aubergine?",
        answers: ["Eggplant", "Aubergine", "Auvergaine"],
        correct: 1
    }

];

let currentQuestion = 0;



function loadQuestion() {
    if (currentQuestion < questions.length) {
        const questionDiv = document.querySelector(".quiz-div");
        questionDiv.style.transition = "opacity 0.8s ease-in-out";
        questionDiv.style.opacity = "0";
        
        setTimeout(() => {
            document.getElementById("question").innerText = questions[currentQuestion].question;
            document.querySelectorAll(".answer").forEach((button, index) => {
                button.innerText = questions[currentQuestion].answers[index];
            });
            document.getElementById("result").innerText = "";
            questionDiv.style.opacity = "1";
        }, 800);
    } else {
        document.querySelector('.quiz-div').innerHTML = "<h3>Quiz beendet! 🎉</h3>";
    }
}

function checkAnswer(selectedIndex) {
    const result = document.getElementById("result");
    if (selectedIndex === questions[currentQuestion].correct) {
        result.innerHTML = "✅ Richtig!";
        result.style.color = "green";
        
        
    } else {
        result.innerHTML = "❌ Leider Falsch!";
        result.style.color = "red";
        result.style.fontSize = "16px";
        
        
    }
    

    setTimeout(() => {
    currentQuestion++;
    loadQuestion();
}, 3000);
}