const { QUESTIONS_PER_GAME, allQuestions, scenarioQuestions, selectFreeQuestions } = globalThis.RABBIT_SAVVY_QUESTION_DATA;

const TOPICS = ["Husbandry", "Health & Biosecurity", "Genetics", "ARBA Procedures", "Breeds & Judging"];
const DEFAULT_STATS = { bestScore: 0, gamesPlayed: 0, history: [], misses: [], recentQuestionIds: [], topicResults: {} };
const STORAGE_KEY = "rabbitHusbandryStudyStats";
const WALLPAPER_DECK_STORAGE_KEY = "rabbitHusbandryWallpaperDeck";
const LAST_WALLPAPER_STORAGE_KEY = "rabbitHusbandryLastWallpaper";
const FULL_ACCESS_STORAGE_KEY = "rabbitHusbandryFullAccess";
const FULL_ACCESS_PRODUCT_ID = "full_question_bank";
const TUTORIAL_SEEN_STORAGE_KEY = "rabbitHusbandryTutorialSeen";
const SAVED_ROUND_STORAGE_KEY = "rabbitHusbandrySavedRound";
const PLAYERS_STORAGE_KEY = "rabbitSavvyPlayers";
const PREFERENCES_STORAGE_KEY = "rabbitSavvyPreferences";
const TEXT_SIZE_STORAGE_KEY = "rabbitSavvyTextSize";
const RECENT_QUESTION_LIMIT = 120;
const FALLBACK_PRICE = "$24.99";
// The Android build sets this in app-config.js. The website stays free until the Google Play launch.
const PURCHASES_ENABLED = globalThis.RABBIT_SAVVY_STORE_BUILD === true;

const sourceQuestions = [...allQuestions, ...scenarioQuestions];
const latestQuestionByPrompt = new Map();
sourceQuestions.forEach((question) => latestQuestionByPrompt.set(question.prompt, question));

const questionBank = sourceQuestions
    .filter((question) => latestQuestionByPrompt.get(question.prompt) === question)
    .map((question) => ({
        ...question,
        source: question.source || (question.topic === "ARBA Procedures" ? "Practice question | ARBA procedures" : "Practice question | General husbandry guidance"),
        reviewStatus: question.reviewStatus || "Practice content - verify current guidance",
    }));

const STUDY_TRACKS = ["cloverbud", "junior", "intermediate", "senior", "registrar"];

const STUDY_PATH_ACCESS = {
    mixed: { topics: TOPICS, tracks: STUDY_TRACKS },
    cloverbud: { topics: ["Husbandry", "Health & Biosecurity"], tracks: ["cloverbud"] },
    junior: { topics: TOPICS, tracks: ["cloverbud", "junior"] },
    intermediate: { topics: TOPICS, tracks: ["cloverbud", "junior", "intermediate"] },
    senior: { topics: TOPICS, tracks: ["cloverbud", "junior", "intermediate", "senior"] },
    registrar: { topics: TOPICS, tracks: ["senior", "registrar"] },
};

function validateQuestionBank() {
    const ids = new Set();
    const problems = [];
    questionBank.forEach((question) => {
        if (!question.id || ids.has(question.id)) problems.push(`duplicate or missing id: ${question.id || question.prompt}`);
        ids.add(question.id);
        const hasValidOptions = Array.isArray(question.options) && question.options.length >= 2;
        if (!question.prompt || !hasValidOptions) problems.push(`incomplete question: ${question.id}`);
        if (!hasValidOptions || !Number.isInteger(question.correctIndex) || question.correctIndex < 0 || question.correctIndex >= question.options.length) problems.push(`invalid correct answer: ${question.id}`);
        if (!TOPICS.includes(question.topic)) problems.push(`invalid topic: ${question.id}`);
        if (!STUDY_TRACKS.includes(question.studyTrack)) problems.push(`invalid study track: ${question.id}`);
        const isReachable = Object.entries(STUDY_PATH_ACCESS)
            .filter(([path]) => path !== "mixed")
            .some(([, access]) => access.topics.includes(question.topic) && access.tracks.includes(question.studyTrack));
        if (!isReachable) problems.push(`unreachable question: ${question.id}`);
    });
    if (problems.length) throw new Error(`Question bank validation failed:\n${problems.join("\n")}`);
}

validateQuestionBank();

const freeQuestionIds = new Set(selectFreeQuestions(questionBank).map((question) => question.id));

const questionText = document.getElementById("question");
const questionCard = document.getElementById("question-card");
const optionsList = document.getElementById("options");
const factBox = document.getElementById("fact");
const progress = document.getElementById("progress");
const celebration = document.getElementById("celebration");
const form = document.getElementById("answer-form");
const answerInput = document.getElementById("answer");
const feedback = document.getElementById("feedback");
const score = document.getElementById("score");
const nextButton = document.getElementById("next");
const pauseButton = document.getElementById("pause");
const exitButton = document.getElementById("exit");
const statsElement = document.getElementById("stats");
const summarySection = document.getElementById("summary");
const recapPanel = document.getElementById("recap-panel");
const summaryNote = document.getElementById("summary-note");
const summaryList = document.getElementById("summary-list");
const readiness = document.getElementById("readiness");
const historySection = document.getElementById("study-history");
const historySummary = document.getElementById("history-summary");
const topicScores = document.getElementById("topic-scores");
const topicScoreRows = document.getElementById("topic-score-rows");
const studyMode = document.getElementById("study-mode");
const roundSize = document.getElementById("round-size");
const studyTrack = document.getElementById("study-track");
const chooseStudyLevelsButton = document.getElementById("choose-study-levels");
const studyTrackFilters = document.getElementById("study-track-filters");
const studyLevelsModal = document.getElementById("study-levels-modal");
const closeStudyLevelsModalButton = document.getElementById("close-study-levels-modal");
const startRoundButton = document.getElementById("start-round");
const topicFilters = document.getElementById("topic-filters");
const printReportButton = document.getElementById("print-report");
const confidenceFieldset = document.getElementById("confidence");
const confidenceHelpButton = document.getElementById("confidence-help");
const confidenceModal = document.getElementById("confidence-modal");
const closeConfidenceModalButton = document.getElementById("close-confidence-modal");
const tutorialModal = document.getElementById("tutorial-modal");
const closeTutorialModalButton = document.getElementById("close-tutorial-modal");
const tutorialHelpButton = document.getElementById("tutorial-help");
const upgradePanel = document.getElementById("upgrade-panel");
const upgradeDetails = document.getElementById("upgrade-details");
const upgradeButton = document.getElementById("upgrade-button");
const restorePurchaseButton = document.getElementById("restore-purchase");
const purchaseStatus = document.getElementById("purchase-status");
const grownupModal = document.getElementById("grownup-modal");
const grownupForm = document.getElementById("grownup-form");
const grownupQuestion = document.getElementById("grownup-question");
const grownupAnswer = document.getElementById("grownup-answer");
const grownupMessage = document.getElementById("grownup-message");
const questionBankCount = document.getElementById("question-bank-count");
const startPanel = document.getElementById("start-panel");
const setupPanel = document.getElementById("setup-panel");
const questionWorkspace = document.getElementById("question-workspace");
const levelButtons = document.getElementById("level-buttons");
const playerSelect = document.getElementById("player-select");
const playersModal = document.getElementById("players-modal");
const playersMessage = document.getElementById("players-message");
const renamePlayerInput = document.getElementById("rename-player");
const addPlayerInput = document.getElementById("add-player");
const removePlayerButton = document.getElementById("remove-player");
const textSizeSelect = document.getElementById("text-size");
const autoRead = document.getElementById("auto-read");
const readButton = document.getElementById("read-question");
const gameAutoRead = document.getElementById("game-auto-read");
const voiceSelect = document.getElementById("voice-select");
const voiceStatus = document.getElementById("voice-status");
const welcomePanel = document.getElementById("welcome-panel");
const backToWelcomeButton = document.getElementById("back-to-welcome");
const pausedControls = document.getElementById("paused-controls");
const historyPanel = document.getElementById("history-panel");
const upgradeDetailsPanel = document.getElementById("upgrade-details-panel");
let showingWelcome = true;
let preferredVoice = "";
let availableVoices = [];

function readStoredJson(key, fallback) {
    try {
        return JSON.parse(localStorage.getItem(key)) ?? fallback;
    } catch {
        return fallback;
    }
}

// The first player has an empty id so scores saved before players existed still belong to them.
function loadPlayers() {
    const stored = readStoredJson(PLAYERS_STORAGE_KEY, {});
    const list = Array.isArray(stored.list) ? stored.list.filter((player) => typeof player?.id === "string" && player.name) : [];
    if (!list.length) list.push({ id: "", name: "Player 1" });
    return { list, currentId: list.some((player) => player.id === stored.currentId) ? stored.currentId : list[0].id };
}

const players = loadPlayers();
function savePlayers() { localStorage.setItem(PLAYERS_STORAGE_KEY, JSON.stringify(players)); }
function currentPlayer() { return players.list.find((player) => player.id === players.currentId); }
function playerKey(baseKey, playerId = players.currentId) { return playerId ? `${baseKey}:${playerId}` : baseKey; }

function loadStats() {
    try {
        const stored = JSON.parse(localStorage.getItem(playerKey(STORAGE_KEY)) || "{}");
        return { ...structuredClone(DEFAULT_STATS), ...stored, history: Array.isArray(stored.history) ? stored.history : [], misses: Array.isArray(stored.misses) ? stored.misses : [], recentQuestionIds: Array.isArray(stored.recentQuestionIds) ? stored.recentQuestionIds : [], topicResults: stored.topicResults || {} };
    } catch {
        return structuredClone(DEFAULT_STATS);
    }
}

let stats = loadStats();
let questions = [];
let answersLog = [];
let currentIndex = 0;
let currentScore = 0;
let waitingForNext = false;
let roundComplete = false;
let roundPaused = false;
let roundMode = "learn";
let celebrationTimeoutId;
const betaFullAccess = false;
let hasFullAccess = !PURCHASES_ENABLED || localStorage.getItem(FULL_ACCESS_STORAGE_KEY) === "true";

function saveStats() { localStorage.setItem(playerKey(STORAGE_KEY), JSON.stringify(stats)); }
function selectedTopics() { return [...topicFilters.querySelectorAll("input:checked")].map((input) => input.value); }
function currentMode() { return studyMode.value; }
function currentStudyTrack() { return studyTrack.value; }
function selectedStudyTracks() {
    return currentStudyTrack() === "mixed"
        ? [...studyTrackFilters.querySelectorAll("input:checked")].map((input) => input.value)
        : currentPathAccess().tracks;
}
function selectedRoundSize(availableCount) { return roundSize.value === "all" ? availableCount : Number(roundSize.value); }

function currentPathAccess() { return STUDY_PATH_ACCESS[currentStudyTrack()]; }

function updateStudyTrackFilters() {
    chooseStudyLevelsButton.hidden = currentStudyTrack() !== "mixed";
}

function showStudyLevelsModal() {
    studyLevelsModal.hidden = false;
    studyLevelsModal.setAttribute("aria-hidden", "false");
    closeStudyLevelsModalButton.focus();
}

function hideStudyLevelsModal() {
    studyLevelsModal.hidden = true;
    studyLevelsModal.setAttribute("aria-hidden", "true");
}

function updateTopicFilters(selectAllAvailable = false) {
    const pathAccess = currentPathAccess();
    const availableTopics = new Set(availableQuestions()
        .filter((question) => selectedStudyTracks().includes(question.studyTrack) && pathAccess.topics.includes(question.topic))
        .map((question) => question.topic));
    const topicInputs = [...topicFilters.querySelectorAll("input")];

    topicInputs.forEach((input) => {
        input.disabled = !availableTopics.has(input.value);
        if (input.disabled) input.checked = false;
    });
    if (selectAllAvailable || !topicInputs.some((input) => input.checked && !input.disabled)) {
        topicInputs.filter((input) => !input.disabled).forEach((input) => { input.checked = true; });
    }
}

function eligibleQuestions() {
    const topics = selectedTopics();
    const pathAccess = currentPathAccess();
    const matchingQuestions = availableQuestions().filter((question) =>
        topics.includes(question.topic)
        && pathAccess.topics.includes(question.topic)
        && selectedStudyTracks().includes(question.studyTrack)
    );
    return currentMode() === "review"
        ? matchingQuestions.filter((question) => stats.misses.includes(question.id))
        : matchingQuestions;
}

function updateQuestionBankCount() {
    if (!questionBankCount) return;
    if (currentMode() === "review") {
        const missedCount = eligibleQuestions().length;
        questionBankCount.textContent = missedCount
            ? `${missedCount} missed questions ready to practice.`
            : "No missed questions to practice here yet. Choose Learn or Exam in More settings.";
        return;
    }
    const pathAccess = currentPathAccess();
    const accessibleCount = availableQuestions().filter((question) =>
        pathAccess.topics.includes(question.topic)
        && selectedStudyTracks().includes(question.studyTrack)
    ).length;
    questionBankCount.textContent = `${accessibleCount} questions ready to play.`;
}

function updateRoundAvailability() {
    const availableCount = eligibleQuestions().length;
    [...roundSize.options].forEach((option) => {
        option.disabled = option.value !== "all" && Number(option.value) > availableCount;
    });
    if (roundSize.selectedOptions[0].disabled) {
        roundSize.value = currentMode() === "review" || availableCount < 10 ? "all" : "10";
    }
    startRoundButton.disabled = availableCount === 0;
    updateQuestionBankCount();
}

function showTutorial() {
    tutorialModal.hidden = false;
    tutorialModal.setAttribute("aria-hidden", "false");
    closeTutorialModalButton.focus();
}

function hideTutorial() {
    tutorialModal.hidden = true;
    tutorialModal.setAttribute("aria-hidden", "true");
    localStorage.setItem(TUTORIAL_SEEN_STORAGE_KEY, "true");
}

function availableQuestions() {
    return hasFullAccess ? questionBank : questionBank.filter((question) => freeQuestionIds.has(question.id));
}

function updateUpgradePanel() {
    if (!upgradePanel || !upgradeDetails || !upgradeButton || !restorePurchaseButton) return;
    document.getElementById("upgrade-details-panel").hidden = !PURCHASES_ENABLED;
    const lockedQuestionCount = questionBank.length - freeQuestionIds.size;
    const registrarOption = studyTrack.querySelector('option[value="registrar"]');
    registrarOption.disabled = !hasFullAccess;
    document.getElementById("upgrade-summary").textContent = hasFullAccess ? "Full Question Bank" : `Unlock all ${questionBank.length} questions`;
    document.getElementById("upgrade-kicker").textContent = hasFullAccess ? "Unlocked" : "Free to start";
    document.getElementById("upgrade-title").textContent = hasFullAccess
        ? `All ${questionBank.length} questions are ready to study`
        : `${freeQuestionIds.size} of ${questionBank.length} questions are ready to study`;
    upgradeButton.textContent = `Unlock Full Bank - ${fullAccessPrice()}`;
    upgradePanel.classList.toggle("unlocked", hasFullAccess);
    upgradeDetails.textContent = hasFullAccess
        ? betaFullAccess
            ? `Beta access is on: all ${questionBank.length} questions are ready to test.`
            : `Full Question Bank unlocked: all ${questionBank.length} questions are ready to study.`
        : `Unlock Rabbit Savvy's comprehensive, independently authored study companion for exhibitors, breeders, and serious rabbit people. Explore structured rabbit knowledge across care, health, genetics, show procedures, and breeds and judging - all available offline. Includes ${lockedQuestionCount} more questions with one payment of ${fullAccessPrice()} for lifetime access.`;
    upgradeButton.hidden = hasFullAccess;
    restorePurchaseButton.hidden = hasFullAccess;
    updateTopicFilters();
    updateRoundAvailability();
}

function grantFullAccess() {
    hasFullAccess = true;
    localStorage.setItem(FULL_ACCESS_STORAGE_KEY, "true");
    if (purchaseStatus) purchaseStatus.textContent = "Full Question Bank unlocked. Thank you for supporting HopNCode.";
    updateUpgradePanel();
}

function playStore() {
    return window.CdvPurchase?.store;
}

function fullAccessOffer() {
    const purchase = window.CdvPurchase;
    return purchase ? playStore()?.get(FULL_ACCESS_PRODUCT_ID, purchase.Platform.GOOGLE_PLAY)?.getOffer() : undefined;
}

function fullAccessPrice() {
    return fullAccessOffer()?.pricingPhases?.[0]?.price || FALLBACK_PRICE;
}

function setPurchaseStatus(message) {
    if (purchaseStatus) purchaseStatus.textContent = message;
}

function showPurchaseError(error) {
    if (!error || hasFullAccess) return;
    setPurchaseStatus(error.code === window.CdvPurchase.ErrorCode.PAYMENT_CANCELLED
        ? "Purchase canceled. You can unlock the full bank any time."
        : navigator.onLine === false
            ? "Connect to the internet to unlock or restore the full bank."
            : "Google Play could not finish that. Please try again.");
}

function initializeBilling() {
    if (!PURCHASES_ENABLED || betaFullAccess) return;
    const purchase = window.CdvPurchase;
    const store = playStore();
    if (!purchase || !store) return;

    store.register({
        id: FULL_ACCESS_PRODUCT_ID,
        type: purchase.ProductType.NON_CONSUMABLE,
        platform: purchase.Platform.GOOGLE_PLAY,
    });
    store.when().productUpdated(updateUpgradePanel);
    store.when().approved((transaction) => transaction.verify());
    store.when().verified((receipt) => {
        grantFullAccess();
        receipt.finish();
    });
    store.error(showPurchaseError);
    store.initialize([purchase.Platform.GOOGLE_PLAY]);
}

function beginPurchase() {
    const purchase = window.CdvPurchase;
    const store = playStore();
    if (!purchase || !store) {
        if (purchaseStatus) purchaseStatus.textContent = "Purchases are available in the Google Play version of the app.";
        return;
    }
    const offer = fullAccessOffer();
    if (!offer) {
        setPurchaseStatus(navigator.onLine === false
            ? "Connect to the internet to unlock the full bank. After that, every question works offline."
            : "The Full Question Bank is not available yet. Please try again shortly.");
        store.update();
        return;
    }
    setPurchaseStatus("Opening Google Play...");
    offer.order().then(showPurchaseError);
}

let grownupTotal = 0;

function newGrownupQuestion() {
    const first = 3 + Math.floor(Math.random() * 7);
    const second = 3 + Math.floor(Math.random() * 7);
    grownupTotal = first * second;
    grownupQuestion.textContent = `What is ${first} × ${second}?`;
    grownupAnswer.value = "";
}

function showGrownupStep() {
    newGrownupQuestion();
    grownupMessage.textContent = "";
    grownupModal.hidden = false;
    grownupModal.setAttribute("aria-hidden", "false");
    grownupAnswer.focus();
}

function hideGrownupStep() {
    grownupModal.hidden = true;
    grownupModal.setAttribute("aria-hidden", "true");
    upgradeButton.focus();
}

function checkGrownupAnswer(event) {
    event.preventDefault();
    if (Number(grownupAnswer.value) !== grownupTotal) {
        newGrownupQuestion();
        grownupMessage.textContent = "Not quite. Here is a new one for your grown-up.";
        grownupAnswer.focus();
        return;
    }
    hideGrownupStep();
    beginPurchase();
}

async function restorePurchase() {
    const store = playStore();
    if (!store) {
        if (purchaseStatus) purchaseStatus.textContent = "Restore purchases from the Google Play version of the app.";
        return;
    }
    if (navigator.onLine === false) {
        setPurchaseStatus("Connect to the internet to restore your purchase.");
        return;
    }
    setPurchaseStatus("Checking your previous Google Play purchases...");
    const error = await store.restorePurchases();
    if (hasFullAccess || error) return;
    if (store.owned(FULL_ACCESS_PRODUCT_ID)) grantFullAccess();
    else setPurchaseStatus("No earlier purchase was found. Check that you are signed in to the Google account that bought it.");
}

function topicKey(topic) {
    return topic.toLowerCase().replace(/[ &]+/g, "-");
}

function stopCelebration() {
    clearTimeout(celebrationTimeoutId);
    celebration.classList.remove("show");
    celebration.querySelectorAll(".bonus-bunny").forEach((bunny) => bunny.remove());
}

function playCelebration() {
    const colorSets = [
        ["#ffeef7", "#f5c4d6"],
        ["#f2ffdf", "#c9ec7f"],
        ["#e5f2ff", "#7ac5ff"],
        ["#ffe7d8", "#ffb07a"],
        ["#f0e2ff", "#c09dff"],
        ["#e3fff6", "#6fe3c7"],
        ["#fff3e1", "#ffcd82"],
    ];
    for (let index = 0; index < 16; index += 1) {
        const bunny = document.createElement("span");
        const [bodyBase, accentColor] = colorSets[Math.floor(Math.random() * colorSets.length)];
        bunny.className = "bunny bonus-bunny";
        bunny.style.left = `${4 + Math.random() * 90}%`;
        bunny.style.bottom = `${8 + Math.random() * 58}%`;
        bunny.style.animationDelay = `${Math.random() * 1.6}s`;
        bunny.style.setProperty("--hop-scale", `${0.75 + Math.random() * 0.5}`);
        bunny.style.setProperty("--body-base", bodyBase);
        bunny.style.setProperty("--accent-color", accentColor);
        celebration.appendChild(bunny);
    }
    celebration.classList.add("show");
    clearTimeout(celebrationTimeoutId);
    celebrationTimeoutId = setTimeout(stopCelebration, 4000);
}

function shuffleQuestions(pool) {
    const shuffled = [...pool];
    for (let index = shuffled.length - 1; index > 0; index -= 1) {
        const randomIndex = Math.floor(Math.random() * (index + 1));
        [shuffled[index], shuffled[randomIndex]] = [shuffled[randomIndex], shuffled[index]];
    }
    return shuffled;
}

// Look-alike questions share a series. Rounds hold about one per ten questions unless there is nothing else to ask.
function limitSeries(orderedQuestions, count) {
    const limit = Math.ceil(count / 10);
    const used = {};
    const picked = [];
    const held = [];
    orderedQuestions.forEach((question) => {
        const seriesCount = used[question.series] || 0;
        if (question.series && seriesCount >= limit) {
            held.push(question);
            return;
        }
        if (question.series) used[question.series] = seriesCount + 1;
        picked.push(question);
    });
    return shuffleQuestions([...picked, ...held].slice(0, count));
}

function pickRandomQuestions(pool, count) {
    const recentIds = new Set(stats.recentQuestionIds);
    const freshQuestions = shuffleQuestions(pool.filter((question) => !recentIds.has(question.id)));
    const repeatedQuestions = shuffleQuestions(pool.filter((question) => recentIds.has(question.id)));
    const orderedQuestions = [...freshQuestions, ...repeatedQuestions];
    return currentMode() === "review" ? orderedQuestions.slice(0, count) : limitSeries(orderedQuestions, Math.min(count, pool.length));
}

function rememberSelectedQuestions(selectedQuestions) {
    const selectedIds = selectedQuestions.map((question) => question.id);
    stats.recentQuestionIds = [...selectedIds, ...stats.recentQuestionIds.filter((id) => !selectedIds.includes(id))]
        .slice(0, RECENT_QUESTION_LIMIT);
    saveStats();
}

function setRandomBackground() {
    const backgrounds = globalThis.RABBIT_WALLPAPERS;
    let deck;
    try {
        deck = JSON.parse(localStorage.getItem(WALLPAPER_DECK_STORAGE_KEY) || "[]");
    } catch {
        deck = [];
    }
    deck = Array.isArray(deck) ? deck.filter((background) => backgrounds.includes(background)) : [];
    if (!deck.length) {
        deck = [...backgrounds];
        for (let index = deck.length - 1; index > 0; index -= 1) {
            const randomIndex = Math.floor(Math.random() * (index + 1));
            [deck[index], deck[randomIndex]] = [deck[randomIndex], deck[index]];
        }
        const previousBackground = localStorage.getItem(LAST_WALLPAPER_STORAGE_KEY);
        if (deck.length > 1 && deck[deck.length - 1] === previousBackground) {
            [deck[deck.length - 1], deck[deck.length - 2]] = [deck[deck.length - 2], deck[deck.length - 1]];
        }
    }
    const background = deck.pop();
    localStorage.setItem(WALLPAPER_DECK_STORAGE_KEY, JSON.stringify(deck));
    localStorage.setItem(LAST_WALLPAPER_STORAGE_KEY, background);
    document.body.style.setProperty("--game-background", `url("${background}")`);
}

function shuffleOptions(question) {
    const entries = question.options.map((text, index) => ({ text, index }));
    for (let index = entries.length - 1; index > 0; index -= 1) {
        const randomIndex = Math.floor(Math.random() * (index + 1));
        [entries[index], entries[randomIndex]] = [entries[randomIndex], entries[index]];
    }
    return arrangeOptions(question, entries.map((entry) => entry.index));
}

function arrangeOptions(question, optionOrder) {
    return {
        ...question,
        optionOrder,
        options: optionOrder.map((index) => question.options[index]),
        correctIndex: optionOrder.indexOf(question.correctIndex),
    };
}

function clearSavedRound() { localStorage.removeItem(playerKey(SAVED_ROUND_STORAGE_KEY)); }

function saveRound() {
    if (!questions.length || roundComplete) return;
    localStorage.setItem(playerKey(SAVED_ROUND_STORAGE_KEY), JSON.stringify({
        mode: roundMode,
        questions: questions.map(({ id, optionOrder }) => ({ id, optionOrder })),
        answers: answersLog.map(({ selectedIndex, confidence }) => ({ selectedIndex, confidence })),
        currentIndex,
    }));
}

function readSavedRound() {
    try {
        const saved = JSON.parse(localStorage.getItem(playerKey(SAVED_ROUND_STORAGE_KEY)) || "null");
        if (!saved) return null;
        const available = new Map(availableQuestions().map((question) => [question.id, question]));
        const savedQuestions = saved.questions.map(({ id, optionOrder }) => {
            const question = available.get(id);
            const orderIsValid = question
                && optionOrder.length === question.options.length
                && question.options.every((_, index) => optionOrder.includes(index));
            if (!orderIsValid) throw new Error("The question bank changed since this round was saved.");
            return arrangeOptions(question, optionOrder);
        });
        const answered = saved.answers.length;
        const positionIsValid = Number.isInteger(saved.currentIndex)
            && saved.currentIndex >= 0
            && saved.currentIndex < savedQuestions.length
            && (answered === saved.currentIndex || answered === saved.currentIndex + 1);
        if (!positionIsValid || !["learn", "exam", "review"].includes(saved.mode)) throw new Error("The saved round is incomplete.");
        const answers = saved.answers.map(({ selectedIndex, confidence }, index) => ({
            ...savedQuestions[index],
            selectedIndex,
            confidence,
            isCorrect: selectedIndex === savedQuestions[index].correctIndex,
        }));
        return { mode: saved.mode, questions: savedQuestions, answers, currentIndex: saved.currentIndex };
    } catch {
        clearSavedRound();
        return null;
    }
}

function resumeSavedRound(startPaused = false) {
    const saved = readSavedRound();
    if (!saved) return false;
    ({ mode: roundMode, questions, answers: answersLog, currentIndex } = saved);
    currentScore = answersLog.filter((entry) => entry.isCorrect).length;
    roundComplete = false;
    roundPaused = startPaused;
    setRandomBackground();
    renderQuestion();
    if (roundPaused) setAnswerLocked(true);
    if (answersLog.length > currentIndex) {
        const answer = answersLog[currentIndex];
        const confidenceInput = document.querySelector(`input[name="confidence"][value="${answer.confidence}"]`);
        if (confidenceInput) confidenceInput.checked = true;
        showAnswerResult(questions[currentIndex], answer);
    }
    feedback.textContent = roundPaused ? "Your saved round is paused." : "Welcome back! Your round is right where you left it.";
    return true;
}

function updateStatsDisplay() {
    statsElement.textContent = `Best: ${stats.bestScore} | Rounds: ${stats.gamesPlayed} | Questions to review: ${stats.misses.length}`;
    const recent = stats.history.slice(-5);
    document.getElementById("history-player").textContent = `Study history for ${currentPlayer().name}`;
    historySummary.textContent = recent.length ? `Recent scores: ${recent.map((round) => `${round.score}/${round.total}`).join(" | ")}` : "Complete a round to begin building your study history.";
    renderTopicScores();
}

function renderTopicScores() {
    const rows = TOPICS.filter((topic) => stats.topicResults[topic]?.total).map((topic) => {
        const { correct, total } = stats.topicResults[topic];
        const row = document.createElement("tr");
        const heading = document.createElement("th");
        heading.scope = "row";
        heading.textContent = topic;
        row.appendChild(heading);
        [`${correct} of ${total}`, `${Math.round((correct / total) * 100)}%`].forEach((text) => {
            const cell = document.createElement("td");
            cell.textContent = text;
            row.appendChild(cell);
        });
        return row;
    });
    topicScoreRows.replaceChildren(...rows);
    topicScores.hidden = !rows.length;
}

function updateScoreDisplay() {
    score.textContent = roundMode === "exam" && !roundComplete
        ? `Answered: ${answersLog.length} / ${questions.length}`
        : `Score: ${currentScore} / ${questions.length}`;
}

function setAnswerLocked(locked) {
    optionsList.querySelectorAll("button").forEach((button) => { button.disabled = locked; });
}

function resetConfidence() {
    document.querySelectorAll('input[name="confidence"]').forEach((input) => { input.checked = false; });
}

function renderQuestion() {
    const question = questions[currentIndex];
    const activeTopic = topicKey(question.topic);
    progress.textContent = `Question ${currentIndex + 1} | ${roundMode === "exam" ? "Exam Mode" : roundMode === "review" ? "Review Mode" : "Learn Mode"}`;
    questionCard.dataset.topic = activeTopic;
    topicFilters.dataset.activeTopic = activeTopic;
    questionText.textContent = question.prompt;
    optionsList.replaceChildren();
    question.options.forEach((option, index) => {
        const button = document.createElement("button");
        button.type = "button";
        button.className = "answer-option";
        button.textContent = `${index + 1}. ${option}`;
        button.addEventListener("click", () => submitAnswer(index));
        optionsList.appendChild(button);
    });
    factBox.textContent = "";
    feedback.textContent = "";
    feedback.className = "";
    resetConfidence();
    updateScoreDisplay();
    waitingForNext = false;
    setAnswerLocked(false);
    updateActionButtons();
    stopCelebration();
    stopReading();
    if (autoRead.checked && !roundPaused) readCurrentCard();
}

function selectedConfidence() {
    return document.querySelector('input[name="confidence"]:checked')?.value || "not rated";
}

function addExplanation(question, selectedIndex, isCorrect) {
    if (roundMode === "exam") return;
    factBox.textContent = isCorrect
        ? question.fact || ""
        : `The best answer is “${question.options[question.correctIndex]}.” ${question.fact || ""}`;
}

function submitAnswer(selectedIndex) {
    if (!questions.length || waitingForNext || roundComplete || roundPaused) return;
    const question = questions[currentIndex];
    if (selectedIndex < 0 || selectedIndex >= question.options.length) {
        feedback.textContent = "Choose one of the available answers.";
        return;
    }
    const isCorrect = selectedIndex === question.correctIndex;
    const answer = { ...question, selectedIndex, isCorrect, confidence: selectedConfidence() };
    answersLog.push(answer);
    if (isCorrect) currentScore += 1;
    if (isCorrect && roundMode !== "exam") playCelebration();
    else stopCelebration();
    showAnswerResult(question, answer);
    saveRound();
    stopReading();
    if (autoRead.checked && roundMode !== "exam") readCurrentCard();
}

function showAnswerResult(question, { selectedIndex, isCorrect }) {
    feedback.textContent = roundMode === "exam" ? "Answer saved. Your results come at the end." : "";
    feedback.className = "";
    addExplanation(question, selectedIndex, isCorrect);
    updateScoreDisplay();
    waitingForNext = true;
    setAnswerLocked(true);
    updateActionButtons();
}

function updateScreen() {
    const playing = questions.length > 0 && !roundComplete;
    welcomePanel.hidden = !showingWelcome;
    backToWelcomeButton.hidden = showingWelcome || (playing && !roundPaused);
    startPanel.hidden = showingWelcome || (playing && !roundPaused);
    startPanel.classList.toggle("paused", playing && roundPaused);
    pausedControls.hidden = !playing || !roundPaused;
    setupPanel.hidden = showingWelcome || playing;
    questionWorkspace.hidden = showingWelcome || !questions.length || roundPaused;
    historyPanel.hidden = showingWelcome;
    upgradeDetailsPanel.hidden = showingWelcome || !PURCHASES_ENABLED;
    recapPanel.hidden = showingWelcome || !roundComplete;
    feedback.hidden = showingWelcome;
    document.querySelector("footer").hidden = showingWelcome;
}

function updateActionButtons() {
    updateScreen();
    nextButton.hidden = showingWelcome || roundPaused || (!waitingForNext && !roundComplete);
    pauseButton.hidden = showingWelcome || !questions.length || roundComplete;
    exitButton.hidden = showingWelcome || !questions.length || roundComplete;
    nextButton.textContent = roundComplete ? "Play Again" : currentIndex === questions.length - 1 ? "Finish Round" : "Next Question";
    pauseButton.textContent = roundPaused ? "Resume Round" : "Pause Round";
    exitButton.textContent = "Quit Round";
}

function pauseRound() {
    roundPaused = true;
    stopReading();
    saveRound();
    feedback.textContent = "Round paused. Resume when you are ready.";
    setAnswerLocked(true);
    updateActionButtons();
}

function resumeRound() {
    roundPaused = false;
    feedback.textContent = "";
    setAnswerLocked(waitingForNext);
    updateActionButtons();
    document.getElementById("home-from-game").focus();
}

function leaveRound() {
    stopCelebration();
    stopReading();
    questions = [];
    answersLog = [];
    currentIndex = 0;
    currentScore = 0;
    waitingForNext = false;
    roundComplete = false;
    roundPaused = false;
    recapPanel.hidden = true;
    questionText.textContent = "";
    optionsList.replaceChildren();
    factBox.textContent = "";
    score.textContent = "";
    feedback.textContent = "";
    updateActionButtons();
}

function quitRound() {
    clearSavedRound();
    leaveRound();
    feedback.textContent = "Round quit. Your study history was not changed.";
}

function openUpgradePanel() {
    const panel = document.getElementById("upgrade-details-panel");
    panel.open = true;
    panel.scrollIntoView({ block: "center" });
    setPurchaseStatus("The Registrar study guide comes with the Full Question Bank.");
}

function savePreferences() {
    localStorage.setItem(playerKey(PREFERENCES_STORAGE_KEY), JSON.stringify({ track: currentStudyTrack(), readAloud: autoRead.checked, voice: preferredVoice }));
}

function setStudyTrack(track) {
    studyTrack.value = track;
    levelButtons.querySelectorAll("button").forEach((button) => button.setAttribute("aria-pressed", String(button.dataset.track === track)));
    updateStudyTrackFilters();
    updateTopicFilters(true);
    updateRoundAvailability();
}

function applyPreferences() {
    const preferences = readStoredJson(playerKey(PREFERENCES_STORAGE_KEY), {});
    const track = STUDY_PATH_ACCESS[preferences.track] && (hasFullAccess || preferences.track !== "registrar") ? preferences.track : "mixed";
    autoRead.checked = Boolean(preferences.readAloud) && canReadAloud();
    gameAutoRead.checked = autoRead.checked;
    preferredVoice = typeof preferences.voice === "string" ? preferences.voice : "";
    updateVoiceOptions();
    setStudyTrack(track);
}

function renderPlayers() {
    playerSelect.replaceChildren(...players.list.map((player) => new Option(player.name, player.id, false, player.id === players.currentId)));
    renamePlayerInput.value = currentPlayer().name;
    removePlayerButton.hidden = players.list.length < 2;
}

function switchPlayer(playerId) {
    players.currentId = playerId;
    savePlayers();
    stats = loadStats();
    leaveRound();
    renderPlayers();
    applyPreferences();
    updateStatsDisplay();
}

function playerNameProblem(name, exceptId) {
    if (!name) return "Type a name first.";
    const taken = players.list.some((player) => player.id !== exceptId && player.name.toLowerCase() === name.toLowerCase());
    return taken ? "Another player already has that name." : "";
}

function renamePlayer(event) {
    event.preventDefault();
    const name = renamePlayerInput.value.trim();
    const problem = playerNameProblem(name, players.currentId);
    if (!problem) {
        currentPlayer().name = name;
        savePlayers();
        renderPlayers();
        updateStatsDisplay();
    }
    playersMessage.textContent = problem || `Saved. Hello, ${name}!`;
}

function addPlayer(event) {
    event.preventDefault();
    const name = addPlayerInput.value.trim();
    const problem = playerNameProblem(name);
    if (!problem) {
        const id = `p${Date.now()}`;
        players.list.push({ id, name });
        addPlayerInput.value = "";
        switchPlayer(id);
    }
    playersMessage.textContent = problem || `Welcome, ${name}! You are playing now.`;
}

function removePlayer() {
    const { id, name } = currentPlayer();
    if (players.list.length < 2 || !window.confirm(`Remove ${name}? This erases ${name}'s scores and missed questions.`)) return;
    [STORAGE_KEY, SAVED_ROUND_STORAGE_KEY, PREFERENCES_STORAGE_KEY].forEach((key) => localStorage.removeItem(playerKey(key, id)));
    players.list = players.list.filter((player) => player.id !== id);
    switchPlayer(players.list[0].id);
    playersMessage.textContent = `${name} was removed.`;
}

function showPlayers() {
    renderPlayers();
    playersMessage.textContent = "";
    playersModal.hidden = false;
    playersModal.setAttribute("aria-hidden", "false");
    renamePlayerInput.focus();
}

function hidePlayers() {
    playersModal.hidden = true;
    playersModal.setAttribute("aria-hidden", "true");
    document.getElementById("edit-players").focus();
}

function applyTextSize(size) {
    const allowed = [...textSizeSelect.options].some((option) => option.value === size) ? size : "100";
    textSizeSelect.value = allowed;
    document.documentElement.style.fontSize = `${allowed}%`;
}

// Android's web view has no built-in speech, so the app uses the phone's own voice through a plugin.
function usesPhoneVoice() { return window.Capacitor?.isNativePlatform?.() === true; }
function canReadAloud() { return usesPhoneVoice() || "speechSynthesis" in window; }

function updateVoiceOptions() {
    voiceSelect.replaceChildren(new Option("Device default", ""));
    availableVoices.forEach(({ voice }) => {
        voiceSelect.add(new Option(usesPhoneVoice() ? `${voice.name} (${voice.voiceURI})` : voice.name, voice.voiceURI));
    });
    voiceSelect.value = availableVoices.some(({ voice }) => voice.voiceURI === preferredVoice) ? preferredVoice : "";
    if (preferredVoice && !voiceSelect.value && availableVoices.length) {
        voiceStatus.textContent = "Your selected voice is unavailable. Choose another voice or use the device default.";
    } else {
        voiceStatus.textContent = "";
    }
}

async function loadVoices() {
    try {
        const voices = usesPhoneVoice()
            ? (await window.Capacitor.nativePromise("TextToSpeech", "getSupportedVoices", {})).voices
            : window.speechSynthesis.getVoices();
        availableVoices = voices.map((voice, index) => ({ voice, index }))
            .filter(({ voice }) => voice.lang.toLowerCase().startsWith("en") && voice.localService && voice.voiceURI);
        updateVoiceOptions();
        if (!availableVoices.length) voiceStatus.textContent = "No additional offline English voices are available on this device.";
    } catch (error) {
        console.error("Could not load reading voices:", error);
        voiceStatus.textContent = "Voice choices could not be loaded. The device default is still available.";
    }
}

let readingId = 0;

function setReading(isReading) {
    readButton.textContent = isReading ? "Stop reading" : "Read aloud";
    readButton.dataset.reading = String(isReading);
}

function stopReading() {
    readingId += 1;
    setReading(false);
    if (usesPhoneVoice()) window.Capacitor.nativePromise("TextToSpeech", "stop", {}).catch(() => {});
    else window.speechSynthesis?.cancel();
}

function speakable(text) {
    return text
        .replace(/(\d)\s*[-–]\s*(?=\d)/g, "$1 to ")
        .replace(/(\d)-class/g, "$1 class")
        .replace(/\blbs?\b/g, "pounds");
}

async function readText(text) {
    stopReading();
    const id = readingId;
    setReading(true);
    try {
        const selectedVoice = availableVoices.find(({ voice }) => voice.voiceURI === preferredVoice);
        if (usesPhoneVoice()) {
            const options = { text: speakable(text), lang: selectedVoice?.voice.lang || "en-US", rate: 0.9, pitch: 1, volume: 1 };
            if (selectedVoice) options.voice = selectedVoice.index;
            await window.Capacitor.nativePromise("TextToSpeech", "speak", options);
        } else {
            await new Promise((resolve, reject) => {
                const speech = new SpeechSynthesisUtterance(speakable(text));
                speech.lang = selectedVoice?.voice.lang || "en-US";
                if (selectedVoice) speech.voice = selectedVoice.voice;
                speech.rate = 0.9;
                speech.onend = resolve;
                speech.onerror = reject;
                window.speechSynthesis.speak(speech);
            });
        }
    } catch {
        if (id === readingId) feedback.textContent = "Reading aloud needs an English voice. Check the text-to-speech settings on this device.";
    }
    if (id === readingId) setReading(false);
}

function readCurrentCard() {
    const question = questions[currentIndex];
    if (!question || !canReadAloud()) return;
    const answers = question.options.map((option, index) => `Answer ${index + 1}: ${option}.`).join(" ");
    const result = answersLog[currentIndex];
    readText(result && factBox.textContent ? `${result.isCorrect ? "That's right! " : ""}${factBox.textContent}` : `${question.prompt} ${answers}`);
}

function renderSummary() {
    const misses = answersLog.filter((entry) => !entry.isCorrect);
    summaryList.replaceChildren();
    summaryNote.textContent = misses.length ? `You got ${currentScore} of ${questions.length}. Review these questions before your next round:` : "Congratulations! You got 100%.";
    misses.forEach((entry) => {
        const item = document.createElement("li");
        const certaintyNote = entry.confidence === "certain" ? " You marked this answer as certain, so it is a good one to revisit." : "";
        item.textContent = `${entry.topic}: ${entry.prompt} Correct answer: ${entry.options[entry.correctIndex]}.${certaintyNote} ${entry.fact || ""}`;
        summaryList.appendChild(item);
    });
    const totalAnswered = Object.values(stats.topicResults).reduce((total, result) => total + result.total, 0);
    const totalCorrect = Object.values(stats.topicResults).reduce((total, result) => total + result.correct, 0);
    readiness.textContent = totalAnswered ? `Overall readiness: ${Math.round((totalCorrect / totalAnswered) * 100)}%. Focus next on ${misses.length ? [...new Set(misses.map((entry) => entry.topic))].join(", ") : "keeping every topic sharp"}.` : "";
    recapPanel.hidden = false;
    recapPanel.open = true;
    summarySection.focus();
}

function completeRound() {
    if (roundComplete) return;
    roundComplete = true;
    waitingForNext = false;
    answersLog.forEach((entry) => {
        const topic = stats.topicResults[entry.topic] || { correct: 0, total: 0 };
        topic.total += 1;
        topic.correct += Number(entry.isCorrect);
        stats.topicResults[entry.topic] = topic;
    });
    const newMisses = answersLog.filter((entry) => !entry.isCorrect).map((entry) => entry.id);
    stats.misses = [...new Set([...stats.misses.filter((id) => !answersLog.some((entry) => entry.id === id && entry.isCorrect)), ...newMisses])];
    stats.gamesPlayed += 1;
    stats.bestScore = Math.max(stats.bestScore, currentScore);
    stats.history = [...stats.history, { score: currentScore, total: questions.length, mode: roundMode, date: new Date().toLocaleDateString() }].slice(-20);
    saveStats();
    clearSavedRound();
    updateStatsDisplay();
    updateScoreDisplay();
    renderSummary();
    feedback.textContent = "Round complete.";
    setAnswerLocked(true);
    updateActionButtons();
}

function startNewGame() {
    if (!hasFullAccess && currentStudyTrack() === "registrar") {
        openUpgradePanel();
        return;
    }
    const pool = eligibleQuestions();
    if (!pool.length) {
        feedback.textContent = currentMode() === "review" ? "No missed questions match these filters yet. Try Learn or Exam mode." : "No questions match those filters. Try a different study path or topic.";
        return;
    }
    const requestedCount = selectedRoundSize(pool.length);
    if (pool.length < requestedCount) {
        feedback.textContent = `This setup has ${pool.length} questions. Pick a smaller round or choose more topics.`;
        return;
    }
    clearSavedRound();
    roundMode = currentMode();
    questions = pickRandomQuestions(pool, requestedCount);
    rememberSelectedQuestions(questions);
    questions = questions.map(shuffleOptions);
    setRandomBackground();
    currentIndex = 0;
    currentScore = 0;
    answersLog = [];
    roundComplete = false;
    roundPaused = false;
    recapPanel.hidden = true;
    renderQuestion();
    document.getElementById("home-from-game").focus();
}

nextButton.addEventListener("click", () => {
    if (roundComplete) return startNewGame();
    if (!waitingForNext || roundPaused) return;
    if (currentIndex === questions.length - 1) return completeRound();
    currentIndex += 1;
    waitingForNext = false;
    renderQuestion();
    saveRound();
});
pauseButton.addEventListener("click", () => {
    if (roundPaused) resumeRound();
    else pauseRound();
});
exitButton.addEventListener("click", quitRound);
startRoundButton.addEventListener("click", startNewGame);
document.getElementById("enter-app").addEventListener("click", () => {
    showingWelcome = false;
    if (!questions.length) resumeSavedRound(true);
    updateActionButtons();
    if (canReadAloud()) loadVoices();
    if (localStorage.getItem(TUTORIAL_SEEN_STORAGE_KEY) !== "true") showTutorial();
});
backToWelcomeButton.addEventListener("click", () => {
    showingWelcome = true;
    stopReading();
    updateActionButtons();
    document.getElementById("enter-app").focus();
});
document.getElementById("home-from-game").addEventListener("click", () => {
    const finished = roundComplete;
    if (finished) leaveRound();
    else pauseRound();
    document.getElementById(finished ? "start-round" : "resume-from-home").focus();
});
document.getElementById("resume-from-home").addEventListener("click", resumeRound);
document.getElementById("quit-from-home").addEventListener("click", quitRound);
[studyMode, roundSize, topicFilters].forEach((control) => {
    control.addEventListener("change", updateRoundAvailability);
});
studyTrackFilters.addEventListener("change", () => {
    updateTopicFilters();
    updateRoundAvailability();
});
studyTrack.addEventListener("change", () => {
    setStudyTrack(currentStudyTrack());
    savePreferences();
    if (currentStudyTrack() === "mixed") showStudyLevelsModal();
});
levelButtons.addEventListener("click", (event) => {
    const track = event.target.closest("button")?.dataset.track;
    if (!track) return;
    if (track === "registrar" && !hasFullAccess) return openUpgradePanel();
    setStudyTrack(track);
    savePreferences();
});
playerSelect.addEventListener("change", () => {
    switchPlayer(playerSelect.value);
    resumeSavedRound(true);
});
document.getElementById("edit-players").addEventListener("click", showPlayers);
document.getElementById("close-players-modal").addEventListener("click", hidePlayers);
document.getElementById("rename-player-form").addEventListener("submit", renamePlayer);
document.getElementById("add-player-form").addEventListener("submit", addPlayer);
removePlayerButton.addEventListener("click", removePlayer);
textSizeSelect.addEventListener("change", () => {
    applyTextSize(textSizeSelect.value);
    localStorage.setItem(TEXT_SIZE_STORAGE_KEY, textSizeSelect.value);
});
autoRead.addEventListener("change", () => {
    gameAutoRead.checked = autoRead.checked;
    if (!autoRead.checked) stopReading();
    savePreferences();
});
gameAutoRead.addEventListener("change", () => {
    autoRead.checked = gameAutoRead.checked;
    if (!autoRead.checked) stopReading();
    savePreferences();
});
voiceSelect.addEventListener("change", () => {
    preferredVoice = voiceSelect.value;
    stopReading();
    savePreferences();
});
voiceSelect.addEventListener("focus", () => {
    if (!availableVoices.length && canReadAloud()) loadVoices();
});
readButton.addEventListener("click", () => {
    if (readButton.dataset.reading === "true") stopReading();
    else readCurrentCard();
});
document.addEventListener("visibilitychange", () => { if (document.hidden) stopReading(); });
chooseStudyLevelsButton.addEventListener("click", showStudyLevelsModal);
closeStudyLevelsModalButton.addEventListener("click", () => {
    hideStudyLevelsModal();
    chooseStudyLevelsButton.focus();
});
studyLevelsModal.addEventListener("click", (event) => {
    if (event.target === studyLevelsModal) hideStudyLevelsModal();
});
upgradeButton?.addEventListener("click", showGrownupStep);
grownupForm?.addEventListener("submit", checkGrownupAnswer);
document.getElementById("grownup-cancel")?.addEventListener("click", hideGrownupStep);
restorePurchaseButton?.addEventListener("click", restorePurchase);
printReportButton.addEventListener("click", () => window.print());
confidenceHelpButton.addEventListener("click", () => {
    confidenceModal.hidden = false;
    confidenceModal.setAttribute("aria-hidden", "false");
    closeConfidenceModalButton.focus();
});
closeConfidenceModalButton.addEventListener("click", () => {
    confidenceModal.hidden = true;
    confidenceModal.setAttribute("aria-hidden", "true");
    confidenceHelpButton.focus();
});
confidenceModal.addEventListener("click", (event) => {
    if (event.target === confidenceModal) {
        closeConfidenceModalButton.click();
    }
});
confidenceFieldset.addEventListener("change", () => {
    if (!waitingForNext || !answersLog.length) return;
    answersLog[answersLog.length - 1].confidence = selectedConfidence();
    saveRound();
});
tutorialHelpButton.addEventListener("click", showTutorial);
closeTutorialModalButton.addEventListener("click", () => {
    hideTutorial();
    tutorialHelpButton.focus();
});
tutorialModal.addEventListener("click", (event) => {
    if (event.target === tutorialModal) hideTutorial();
});
document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && !studyLevelsModal.hidden) {
        hideStudyLevelsModal();
        chooseStudyLevelsButton.focus();
        return;
    }
    if (event.key === "Escape" && !tutorialModal.hidden) {
        hideTutorial();
        tutorialHelpButton.focus();
        return;
    }
    if (event.key === "Escape") {
        if (!grownupModal.hidden) hideGrownupStep();
        else if (!playersModal.hidden) hidePlayers();
        else if (!confidenceModal.hidden) closeConfidenceModalButton.click();
    }
    if (document.querySelector(".tutorial-modal:not([hidden])")) return;
    if (waitingForNext || roundComplete || roundPaused || event.ctrlKey || event.metaKey || event.altKey) return;
    const answerIndex = ["1", "2", "3", "4"].indexOf(event.key);
    if (answerIndex < 0 || answerIndex >= (questions[currentIndex]?.options.length ?? 0)) return;
    const activeElement = document.activeElement;
    if (activeElement?.matches("select, input, textarea")) return;
    submitAnswer(answerIndex);
});

document.addEventListener("deviceready", initializeBilling, { once: true });
if (!usesPhoneVoice() && canReadAloud()) window.speechSynthesis.addEventListener("voiceschanged", loadVoices);
applyTextSize(localStorage.getItem(TEXT_SIZE_STORAGE_KEY));
document.getElementById("read-aloud-setting").hidden = !canReadAloud();
document.getElementById("game-reading-setting").hidden = !canReadAloud();
document.getElementById("voice-setting").hidden = !canReadAloud();
readButton.hidden = !canReadAloud();
renderPlayers();
updateUpgradePanel();
applyPreferences();
updateStatsDisplay();
updateActionButtons();
setRandomBackground();
