// BUJJIAMMA ❤️
// All interactions initialize after the page markup is available.

(() => {
    const byId = (id) => document.getElementById(id);

    // Floating petals
    const petalContainer = byId("petals");
    function createPetal() {
        if (!petalContainer) return;
        const petal = document.createElement("div");
        petal.className = "petal";
        petal.textContent = Math.random() > 0.5 ? "♡" : "✧";
        petal.style.left = `${Math.random() * 100}vw`;
        petal.style.fontSize = `${12 + Math.random() * 18}px`;
        const duration = 7 + Math.random() * 8;
        petal.style.animationDuration = `${duration}s`;
        petalContainer.appendChild(petal);
        window.setTimeout(() => petal.remove(), duration * 1000 + 500);
    }
    if (petalContainer) window.setInterval(createPetal, 700);

    // Main heart interaction
    const mainHeart = byId("mainHeart");
    if (mainHeart) {
        mainHeart.addEventListener("click", () => {
            mainHeart.textContent = "♥";
            mainHeart.style.transform = "scale(1.5)";
            window.setTimeout(() => {
                mainHeart.textContent = "♡";
                mainHeart.style.transform = "scale(1)";
            }, 600);
            for (let i = 0; i < 8; i++) createPetal();
        });
    }

    // Reading progress bar
    const readingProgress = byId("progressBar");
    function updateReadingProgress() {
        if (!readingProgress) return;
        const scrollable = document.documentElement.scrollHeight - window.innerHeight;
        const progress = scrollable > 0 ? (window.scrollY / scrollable) * 100 : 100;
        readingProgress.style.width = `${Math.min(100, Math.max(0, progress))}%`;
    }
    window.addEventListener("scroll", updateReadingProgress, { passive: true });
    updateReadingProgress();

    // Apology envelope
    const envelope = byId("envelope");
    const apologyLetter = byId("apologyLetter");
    if (envelope && apologyLetter) {
        envelope.addEventListener("click", () => {
            if (envelope.classList.contains("open")) return;
            envelope.classList.add("open");
            envelope.setAttribute("aria-expanded", "true");
            const hint = envelope.querySelector(".envelope-hint");
            if (hint) hint.textContent = "Your letter is opening ❤️";
            window.setTimeout(() => {
                apologyLetter.hidden = false;
                apologyLetter.scrollIntoView({ behavior: "smooth", block: "center" });
            }, 900);
        });
    }

    // Relationship timer and wedding countdown
    const relationshipStart = new Date(2026, 3, 9, 0, 0, 0);
    const weddingDate = new Date(2030, 3, 9, 0, 0, 0);
    const setText = (id, value) => { const el = byId(id); if (el) el.textContent = value; };

    function updateRelationshipCounter() {
        const totalSeconds = Math.max(0, Math.floor((Date.now() - relationshipStart.getTime()) / 1000));
        const days = Math.floor(totalSeconds / 86400);
        setText("daysTogether", days);
        setText("hoursTogether", Math.floor((totalSeconds % 86400) / 3600));
        setText("minutesTogether", Math.floor((totalSeconds % 3600) / 60));
        setText("secondsTogether", totalSeconds % 60);
    }

    function addMonths(date, months) {
        const result = new Date(date);
        const day = result.getDate();
        result.setDate(1);
        result.setMonth(result.getMonth() + months);
        const lastDay = new Date(result.getFullYear(), result.getMonth() + 1, 0).getDate();
        result.setDate(Math.min(day, lastDay));
        return result;
    }

    function updateWeddingCounter() {
        const now = new Date();
        if (now >= weddingDate) {
            ["yearsLeft", "monthsLeft", "daysLeft", "hoursLeft", "minutesLeft", "secondsLeft"].forEach(id => setText(id, 0));
            return;
        }
        let cursor = new Date(now);
        let years = 0;
        while (years < 100) {
            const next = new Date(cursor);
            next.setFullYear(next.getFullYear() + 1);
            if (next > weddingDate) break;
            cursor = next;
            years++;
        }
        let months = 0;
        while (months < 11) {
            const next = addMonths(cursor, 1);
            if (next > weddingDate) break;
            cursor = next;
            months++;
        }
        const remainingSeconds = Math.max(0, Math.floor((weddingDate - cursor) / 1000));
        setText("yearsLeft", years);
        setText("monthsLeft", months);
        setText("daysLeft", Math.floor(remainingSeconds / 86400));
        setText("hoursLeft", Math.floor((remainingSeconds % 86400) / 3600));
        setText("minutesLeft", Math.floor((remainingSeconds % 3600) / 60));
        setText("secondsLeft", remainingSeconds % 60);
    }

    function updateLoveTimeline() {
        updateRelationshipCounter();
        updateWeddingCounter();
    }
    updateLoveTimeline();
    window.setInterval(updateLoveTimeline, 1000);

    // Love meter game
    const loveQuestions = [
        { emoji: "😘", question: "How much do you love your Mogudu?" },
        { emoji: "😍", question: "How much do you miss Charan when he's not around?" },
        { emoji: "😂", question: "How much patience do you have to handle your Mogudu's drama?" },
        { emoji: "❤️", question: "How excited are you to spend your entire life with me?" },
        { emoji: "💍", question: "How much are you waiting to become Mrs. Charan?" },
        { emoji: "👨‍👩‍👧‍👦", question: "How excited are you for our little family and our four kids?" },
        { emoji: "🌍", question: "How much do you want to travel the whole world with your Mogudu?" }
    ];

    const slider = byId("love-slider");
    const questionCard = byId("question-card");
    const finalResult = byId("final-result");
    const questionCount = byId("question-count");
    const progressBar = byId("progress-bar");
    const nextButton = byId("next-question");
    const surpriseButton = byId("surprise-button");
    const secretLetter = byId("secret-letter");
    const restartButton = byId("restart-game");
    let currentQuestion = 0;
    let loveAnswers = [];

    function loadQuestion() {
        const question = loveQuestions[currentQuestion];
        setText("question-emoji", question.emoji);
        setText("question-title", question.question);
        setText("question-count", `Question ${currentQuestion + 1} of ${loveQuestions.length}`);
        if (progressBar) progressBar.style.width = `${((currentQuestion + 1) / loveQuestions.length) * 100}%`;
        if (slider) slider.value = 50;
        setText("meter-number", 50);
    }

    function showFinalResult() {
        if (questionCard) questionCard.hidden = true;
        if (questionCount) questionCount.hidden = true;
        if (progressBar) progressBar.style.width = "100%";
        const score = Math.round(loveAnswers.reduce((sum, value) => sum + value, 0) / loveAnswers.length);
        setText("final-score", `${score}%`);
        let message;
        if (score >= 90) message = "Ammuuu! Your Mogudu is officially the luckiest husband-to-be! 😍";
        else if (score >= 70) message = "Chala bagundhi Ammuuu! Your Mogudu is smiling already! 😂❤️";
        else message = "Enti Ammuuu! Inka practice cheyyali anukunta! 😂";
        setText("final-message", message);
        if (finalResult) finalResult.hidden = false;
        if (surpriseButton) surpriseButton.hidden = false;
        if (secretLetter) secretLetter.hidden = true;
    }

    function nextQuestion() {
        if (!slider) return;
        loveAnswers.push(Number(slider.value));
        currentQuestion++;
        if (currentQuestion < loveQuestions.length) loadQuestion();
        else showFinalResult();
    }

    function openSurprise() {
        if (!secretLetter || !surpriseButton) return;
        secretLetter.hidden = false;
        surpriseButton.hidden = true;
        secretLetter.scrollIntoView({ behavior: "smooth", block: "center" });
    }

    function restartGame() {
        currentQuestion = 0;
        loveAnswers = [];
        if (finalResult) finalResult.hidden = true;
        if (questionCard) questionCard.hidden = false;
        if (questionCount) questionCount.hidden = false;
        if (surpriseButton) surpriseButton.hidden = false;
        if (secretLetter) secretLetter.hidden = true;
        loadQuestion();
        if (questionCard) questionCard.scrollIntoView({ behavior: "smooth", block: "center" });
    }

    if (slider) {
        slider.addEventListener("input", () => setText("meter-number", slider.value));
        loadQuestion();
    }
    if (nextButton) nextButton.addEventListener("click", nextQuestion);
    if (surpriseButton) surpriseButton.addEventListener("click", openSurprise);
    if (restartButton) restartButton.addEventListener("click", restartGame);

    console.log("Bujjiamma is running ❤️");
})();
