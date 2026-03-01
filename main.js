let currentTest = [];
let currentIndex = 0;
let score = 0;
let timeLeft = 3600; // 60 minut
let timerInterval;

// Array aralashtirish
function shuffleArray(array) {
    return array.sort(() => Math.random() - 0.5);
}

// Random savol olish
function getRandomQuestions(arr, count) {
    return shuffleArray([...arr]).slice(0, count);
}

// GOST imtihonni boshlash
function startGostTest() {

    let part1 = getRandomQuestions(FAN1, 13);
    let part2 = getRandomQuestions(FAN2, 13);
    let part3 = getRandomQuestions(FAN3, 12);
    let part4 = getRandomQuestions(FAN4, 12);

    currentTest = shuffleArray([
        ...part1,
        ...part2,
        ...part3,
        ...part4
    ]);

    currentIndex = 0;
    score = 0;
    timeLeft = 3600;

    document.getElementById("menu").style.display = "none";
    document.getElementById("quiz").style.display = "block";

    startTimer();
    showQuestion();
}

// Timer
function startTimer() {

    clearInterval(timerInterval);

    timerInterval = setInterval(() => {

        timeLeft--;

        let minutes = Math.floor(timeLeft / 60);
        let seconds = timeLeft % 60;

        document.getElementById("timer").innerText =
            minutes + ":" + (seconds < 10 ? "0" + seconds : seconds);

        if (timeLeft <= 0) {
            clearInterval(timerInterval);
            showResult();
        }

    }, 1000);
}

// Savol ko‘rsatish
function showQuestion() {

    if (currentIndex >= currentTest.length) {
        showResult();
        return;
    }

    let q = currentTest[currentIndex];

    // Variantlarni aralashtiramiz
    let options = q.a.map((text, index) => ({
        text: text,
        originalIndex: index
    }));

    options = shuffleArray(options);

    document.getElementById("quiz").innerHTML = `
        <h3>${currentIndex + 1} / 50</h3>
        <h4>${q.q}</h4>
        ${options.map((opt) =>
            `<button onclick="checkAnswer(${opt.originalIndex}, this)">
                ${opt.text}
            </button><br><br>`
        ).join("")}
    `;
}

// Javob tekshirish
function checkAnswer(selected, buttonElement) {

    let correctIndex = currentTest[currentIndex].c;

    let buttons = document.querySelectorAll("#quiz button");

    buttons.forEach(btn => btn.disabled = true);

    if (selected === correctIndex) {
        score++;
        buttonElement.classList.add("correct");
    } else {
        buttonElement.classList.add("wrong");

        buttons.forEach(btn => {
            if (parseInt(btn.getAttribute("onclick").match(/\d+/)[0]) === correctIndex) {
                btn.classList.add("correct");
            }
        });
    }

    setTimeout(() => {
        currentIndex++;
        showQuestion();
    }, 800);
}

// Natija
function showResult() {

    clearInterval(timerInterval);

    let percent = Math.round((score / 50) * 100);

    document.getElementById("quiz").innerHTML = `
        <div class="result">
            <h2>Imtihon yakunlandi</h2>
            <p>To‘g‘ri javoblar: ${score} / 50</p>
            <p>Foiz: ${percent}%</p>
            <button onclick="location.reload()">Qayta boshlash</button>
        </div>
    `;
}