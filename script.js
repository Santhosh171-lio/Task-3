const quizData = [
{
    type: "single",
    question: "What is 25 × 4 ?",
    options: ["50", "75", "100", "125"],
    answer: "100"
},
{
    type: "fill",
    question: "What is the square root of 144?",
    answer: "12"
},
{
    type: "single",
    question: "Which language is primarily used for web page structure?",
    options: ["Python", "HTML", "Java", "C++"],
    answer: "HTML"
},
{
    type: "multiple",
    question: "Select Programming Languages",
    options: ["Python", "Java", "HTML", "C++"],
    answer: ["Python", "Java", "C++"]
},
{
    type: "single",
    question: "What is the capital of India?",
    options: ["Mumbai", "Chennai", "New Delhi", "Kolkata"],
    answer: "New Delhi"
},
{
    type: "fill",
    question: "How many continents are there on Earth?",
    answer: "7"
},
{
    type: "single",
    question: "Which country won the FIFA World Cup 2022?",
    options: ["Brazil", "Argentina", "France", "Germany"],
    answer: "Argentina"
},
{
    type: "fill",
    question: "How many players are there in a cricket team?",
    answer: "11"
},
{
    type: "single",
    question: "Which company manufactures the iPhone?",
    options: ["Samsung", "Apple", "Xiaomi", "OnePlus"],
    answer: "Apple"
},
{
    type: "multiple",
    question: "Select Car Brands",
    options: ["Toyota", "Honda", "Dell", "BMW"],
    answer: ["Toyota", "Honda", "BMW"]
},
{
    type: "single",
    question: "Which organ pumps blood throughout the human body?",
    options: ["Lungs", "Kidney", "Heart", "Liver"],
    answer: "Heart"
},
{
    type: "fill",
    question: "The basic unit of life is called a ______.",
    answer: "cell"
},
{
    type: "single",
    question: "Which part of the plant performs photosynthesis?",
    options: ["Root", "Stem", "Leaf", "Flower"],
    answer: "Leaf"
},
{
    type: "single",
    question: "Which keyword is used to define a function in Python?",
    options: ["function", "define", "def", "func"],
    answer: "def"
},
{
    type: "fill",
    question: "Python uses ______() function to display output on the screen.",
    answer: "print"
}
];

let currentQuestion = 0;
let score = 0;

const questionContainer = document.getElementById("question-container");
const progress = document.getElementById("progress");
const prevBtn = document.getElementById("prevBtn");
const nextBtn = document.getElementById("nextBtn");
const submitBtn = document.getElementById("submitBtn");

function loadQuestion() {

    const q = quizData[currentQuestion];

    progress.innerHTML =
        "Question " + (currentQuestion + 1) + " of " + quizData.length;

    let html = "<h3>" + q.question + "</h3>";

    if (q.type === "single") {

        q.options.forEach(function(option) {
            html += `
            <div class="option">
                <label>
                    <input type="radio" name="answer" value="${option}">
                    ${option}
                </label>
            </div>`;
        });

    } else if (q.type === "multiple") {

        q.options.forEach(function(option) {
            html += `
            <div class="option">
                <label>
                    <input type="checkbox" value="${option}">
                    ${option}
                </label>
            </div>`;
        });

    } else {

        html += `
        <input type="text" id="fillAnswer" placeholder="Enter your answer">
        `;
    }

    questionContainer.innerHTML = html;

    prevBtn.disabled = currentQuestion === 0;

    if (currentQuestion === quizData.length - 1) {
        nextBtn.style.display = "none";
        submitBtn.style.display = "inline-block";
    } else {
        nextBtn.style.display = "inline-block";
        submitBtn.style.display = "none";
    }
}

function checkAnswer() {

    const q = quizData[currentQuestion];

    if (q.type === "single") {

        const selected =
            document.querySelector('input[name="answer"]:checked');

        if (selected && selected.value === q.answer) {
            score++;
        }

    } else if (q.type === "multiple") {

        const selected =
            document.querySelectorAll('input[type="checkbox"]:checked');

        const answers = [...selected].map(item => item.value);

        const correct =
            q.answer.length === answers.length &&
            q.answer.every(ans => answers.includes(ans));

        if (correct) {
            score++;
        }

    } else {

        const userAnswer =
            document.getElementById("fillAnswer").value.trim();

        if (userAnswer.toLowerCase() === q.answer.toLowerCase()) {
            score++;
        }
    }
}

nextBtn.addEventListener("click", function () {

    checkAnswer();

    currentQuestion++;

    loadQuestion();
});

prevBtn.addEventListener("click", function () {

    if (currentQuestion > 0) {
        currentQuestion--;
        loadQuestion();
    }
});

submitBtn.addEventListener("click", function () {

    checkAnswer();

    const percentage =
        (score / quizData.length) * 100;

    document.getElementById("quiz-box").classList.add("hidden");
    document.getElementById("result").classList.remove("hidden");

    document.getElementById("score").innerHTML =
        "Score : " + score + " / " + quizData.length;

    document.getElementById("percentage").innerHTML =
        "Percentage : " + percentage.toFixed(2) + "%";

    document.getElementById("status").innerHTML =
        percentage >= 50 ? "PASS ✅" : "FAIL ❌";
});

loadQuestion();