// Game State
let currentHadithIndex = 0;
let score = 0;
let streak = 0;
let maxStreak = 0;
let answeredHadiths = new Set();
let shuffledHadiths = [];
let hintsRemaining = 3;
let soundEnabled = true;
let currentHintPopup = null;

// Sound Effects (using Web Audio API)
const audioContext = new (window.AudioContext || window.webkitAudioContext)();

// Sound frequencies for different effects
const SOUNDS = {
    correct: [523.25, 659.25, 783.99, 1046.50], // C major arpeggio
    wrong: [200, 150], // Low descending
    streak: [523.25, 659.25, 783.99, 1046.50, 1318.51], // High ascending
    hint: [440, 554.37], // A and C#
    click: [300], // Simple click
    complete: [523.25, 659.25, 783.99, 1046.50, 1318.51, 1567.98] // Victory fanfare
};

// Play sound effect
function playSound(type) {
    if (!soundEnabled) return;
    
    const frequencies = SOUNDS[type] || [440];
    const now = audioContext.currentTime;
    
    frequencies.forEach((freq, index) => {
        const oscillator = audioContext.createOscillator();
        const gainNode = audioContext.createGain();
        
        oscillator.connect(gainNode);
        gainNode.connect(audioContext.destination);
        
        oscillator.frequency.value = freq;
        oscillator.type = type === 'wrong' ? 'sawtooth' : 'sine';
        
        const startTime = now + (index * 0.08);
        const duration = type === 'complete' ? 0.4 : 0.15;
        
        gainNode.gain.setValueAtTime(0.3, startTime);
        gainNode.gain.exponentialRampToValueAtTime(0.01, startTime + duration);
        
        oscillator.start(startTime);
        oscillator.stop(startTime + duration);
    });
}

// Toggle sound
function toggleSound() {
    soundEnabled = !soundEnabled;
    const btn = document.getElementById('soundToggle');
    if (btn) {
        btn.textContent = soundEnabled ? '🔊' : '🔇';
        btn.classList.toggle('muted', !soundEnabled);
    }
}

// Initialize App
function startApp() {
    startOriginalGame();
}

// Add sound toggle button
function addSoundToggle() {
    if (document.getElementById('soundToggle')) return;
    
    const btn = document.createElement('button');
    btn.id = 'soundToggle';
    btn.className = 'sound-toggle';
    btn.textContent = '🔊';
    btn.onclick = toggleSound;
    document.body.appendChild(btn);
}

// Add hint button
function addHintButton() {
    if (document.getElementById('hintContainer')) return;
    
    const container = document.createElement('div');
    container.id = 'hintContainer';
    container.className = 'hint-container';
    
    const btn = document.createElement('button');
    btn.id = 'hintBtn';
    btn.className = 'hint-btn';
    btn.innerHTML = `💡 تلميح <span class="hint-count" id="hintCount">${hintsRemaining}</span>`;
    btn.onclick = useHint;
    
    container.appendChild(btn);
    document.body.appendChild(container);
}

// Use hint
function useHint() {
    if (hintsRemaining <= 0 || answeredHadiths.has(currentHadithIndex)) {
        return;
    }
    
    playSound('hint');
    hintsRemaining--;
    score = Math.max(0, score - 2); // Deduct 2 points
    updateStats();
    
    // Update hint count display
    const hintCount = document.getElementById('hintCount');
    if (hintCount) hintCount.textContent = hintsRemaining;
    
    // Disable hint button if no hints left
    if (hintsRemaining === 0) {
        const hintBtn = document.getElementById('hintBtn');
        if (hintBtn) hintBtn.disabled = true;
    }
    
    // Find correct answer
    const hadith = shuffledHadiths[currentHadithIndex];
    const correctExample = hadith.examples.find(e => e.correct);
    
    // Remove existing hint popup
    if (currentHintPopup) {
        currentHintPopup.remove();
    }
    
    // Show hint popup
    const popup = document.createElement('div');
    popup.className = 'hint-popup';
    popup.textContent = `💡 تلميح: ${correctExample.text.substring(0, 30)}...`;
    document.body.appendChild(popup);
    currentHintPopup = popup;
    
    // Highlight correct button subtly
    const buttons = document.querySelectorAll('.example-btn');
    buttons.forEach(btn => {
        if (btn.textContent === correctExample.text) {
            btn.classList.add('hint-highlight');
        }
    });
    
    // Remove popup after 3 seconds
    setTimeout(() => {
        popup.remove();
        currentHintPopup = null;
    }, 3000);
}

// Create Floating Particles
function createParticles() {
    const container = document.getElementById('particles');
    container.innerHTML = '';
    for (let i = 0; i < 20; i++) {
        const particle = document.createElement('div');
        particle.className = 'particle';
        particle.style.left = Math.random() * 100 + '%';
        particle.style.width = Math.random() * 8 + 4 + 'px';
        particle.style.height = particle.style.width;
        particle.style.animationDelay = Math.random() * 15 + 's';
        particle.style.animationDuration = (Math.random() * 10 + 15) + 's';
        container.appendChild(particle);
    }
}

// Shuffle Array
function shuffleArray(array) {
    const shuffled = [...array];
    for (let i = shuffled.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
    }
    return shuffled;
}

// Shuffle Examples
function shuffleExamples(examples) {
    const shuffled = [...examples];
    for (let i = shuffled.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
    }
    return shuffled;
}

// Load Hadith
function loadHadith() {
    if (currentHadithIndex >= shuffledHadiths.length) {
        showCompletion();
        return;
    }

    const hadith = shuffledHadiths[currentHadithIndex];
    
    // Reset flip card
    document.getElementById('flipCard').classList.remove('flipped');
    
    // Remove any existing hint highlights
    document.querySelectorAll('.example-btn').forEach(btn => {
        btn.classList.remove('hint-highlight');
    });
    
    // Update content after a short delay
    setTimeout(() => {
        document.getElementById('hadithNumber').textContent = `الحديث ${currentHadithIndex + 1}`;
        document.getElementById('hadithText').textContent = hadith.hadith;
        document.getElementById('topicText').textContent = hadith.topic;
        
        // Load examples
        const examplesGrid = document.getElementById('examplesGrid');
        examplesGrid.innerHTML = '';
        
        const shuffledExamples = shuffleExamples(hadith.examples);
        
        shuffledExamples.forEach((example, index) => {
            const button = document.createElement('button');
            button.className = 'example-btn';
            button.textContent = example.text;
            button.onclick = () => checkAnswer(example.correct, example.explanation, hadith.hadith);
            examplesGrid.appendChild(button);
        });
    }, 400);
}

// Check Answer
function checkAnswer(isCorrect, explanation, hadithText) {
    if (answeredHadiths.has(currentHadithIndex)) {
        return;
    }

    answeredHadiths.add(currentHadithIndex);

    // Update score and streak
    if (isCorrect) {
        score += 10 + (streak * 2);
        streak++;
        if (streak > maxStreak) maxStreak = streak;
        
        // Play correct sound
        playSound(streak >= 5 ? 'streak' : 'correct');
        
        // Show streak multiplier effect
        if (streak >= 3) {
            showStreakMultiplier();
        }
        
        // Confetti effect
        createConfetti();
    } else {
        streak = 0;
        playSound('wrong');
    }

    updateStats();
    updateStreakVisuals();

    // Add animation to buttons
    const buttons = document.querySelectorAll('.example-btn');
    buttons.forEach(button => {
        button.disabled = true;
        if (button.onclick.toString().includes(isCorrect.toString())) {
            button.classList.add(isCorrect ? 'success-animation' : 'error-animation');
        }
    });

    // Show result after animation
    setTimeout(() => {
        showResult(isCorrect, explanation, hadithText);
    }, 600);
}

// Show Streak Multiplier
function showStreakMultiplier() {
    const existing = document.querySelector('.streak-multiplier');
    if (existing) existing.remove();
    
    const multiplier = document.createElement('div');
    multiplier.className = 'streak-multiplier';
    multiplier.textContent = `🔥 x${streak}`;
    document.body.appendChild(multiplier);
    
    setTimeout(() => multiplier.remove(), 1500);
}

// Update Streak Visuals
function updateStreakVisuals() {
    const streakBox = document.querySelector('.streak-box');
    
    // Remove all streak classes
    streakBox.classList.remove('streak-glow', 'streak-5', 'streak-10');
    
    // Add appropriate class based on streak
    if (streak >= 10) {
        streakBox.classList.add('streak-glow', 'streak-10');
    } else if (streak >= 5) {
        streakBox.classList.add('streak-glow', 'streak-5');
    } else if (streak >= 3) {
        streakBox.classList.add('streak-glow');
    }
}

// Show Result with 3D Flip
function showResult(isCorrect, explanation, hadithText) {
    const flipCard = document.getElementById('flipCard');
    const resultCard = document.getElementById('resultCard');
    const resultIcon = document.getElementById('resultIcon');
    const resultTitle = document.getElementById('resultTitle');
    const explanationText = document.getElementById('explanationText');

    // Update result card content
    if (isCorrect) {
        resultCard.className = 'result-card success';
        resultIcon.textContent = '✅';
        resultTitle.textContent = 'إجابة صحيحة! أحسنت!';
    } else {
        resultCard.className = 'result-card error';
        resultIcon.textContent = '❌';
        resultTitle.textContent = 'إجابة خاطئة';
    }
    
    explanationText.textContent = explanation;

    // Flip the card
    flipCard.classList.add('flipped');
}

// Next Question
function nextQuestion() {
    playSound('click');
    currentHadithIndex++;
    loadHadith();
    updateProgress();
}

// Update Stats Display
function updateStats() {
    document.getElementById('score').textContent = score;
    document.getElementById('streak').textContent = streak;
    document.getElementById('progressDisplay').textContent = `${currentHadithIndex + 1}/${hadiths.length}`;
}

// Update Progress Bar
function updateProgress() {
    const percentage = (currentHadithIndex / hadiths.length) * 100;
    document.getElementById('progressFill').style.width = percentage + '%';
    document.getElementById('progressText').textContent = Math.round(percentage) + '%';
}

// Create Confetti Effect
function createConfetti() {
    const container = document.getElementById('confetti');
    const colors = ['#ffd700', '#ffed4e', '#27ae60', '#3498db', '#e74c3c'];
    
    for (let i = 0; i < 50; i++) {
        const confetti = document.createElement('div');
        confetti.className = 'confetti';
        confetti.style.left = Math.random() * 100 + '%';
        confetti.style.background = colors[Math.floor(Math.random() * colors.length)];
        confetti.style.animationDelay = Math.random() * 0.5 + 's';
        confetti.style.animationDuration = (Math.random() * 2 + 2) + 's';
        container.appendChild(confetti);
        
        // Remove after animation
        setTimeout(() => {
            confetti.remove();
        }, 3500);
    }
}

// Show Completion Screen
function showCompletion() {
    playSound('complete');
    document.getElementById('gameContainer').style.display = 'none';
    
    // Remove game UI elements
    const soundToggle = document.getElementById('soundToggle');
    const hintContainer = document.getElementById('hintContainer');
    if (soundToggle) soundToggle.remove();
    if (hintContainer) hintContainer.remove();
    
    document.getElementById('completionScreen').style.display = 'flex';
    
    // Update final stats
    document.getElementById('finalScore').textContent = score;
    document.getElementById('finalStreak').textContent = maxStreak;
    
    // Generate badges based on performance
    const badgesContainer = document.getElementById('achievementBadges');
    badgesContainer.innerHTML = '';
    
    const badges = [];
    
    if (score >= 100) badges.push('🏆');
    if (maxStreak >= 5) badges.push('🔥');
    if (currentHadithIndex >= hadiths.length) badges.push('⭐');
    if (score >= 80) badges.push('🎯');
    
    badges.forEach((badge, index) => {
        const badgeElement = document.createElement('div');
        badgeElement.className = 'badge';
        badgeElement.textContent = badge;
        badgeElement.style.animationDelay = (index * 0.2) + 's';
        badgesContainer.appendChild(badgeElement);
    });
    
    // Big confetti celebration
    for (let i = 0; i < 3; i++) {
        setTimeout(() => createConfetti(), i * 500);
    }
}

// Restart App
function restartApp() {
    playSound('click');
    currentHadithIndex = 0;
    score = 0;
    streak = 0;
    maxStreak = 0;
    hintsRemaining = 3;
    answeredHadiths.clear();
    
    document.getElementById('completionScreen').style.display = 'none';
    document.getElementById('gameContainer').style.display = 'block';
    
    // Re-add UI elements
    addSoundToggle();
    addHintButton();
    
    shuffledHadiths = shuffleArray(hadiths);
    loadHadith();
    updateProgress();
    updateStats();
}

// Splash Screen Animation
function startSplashScreen() {
    const splashScreen = document.getElementById('splashScreen');
    const welcomeScreen = document.getElementById('welcomeScreen');
    const loadingFill = document.getElementById('loadingFill');
    
    // Animate loading bar for 12 seconds
    let progress = 0;
    const duration = 12000; // 12 seconds
    const interval = 100; // Update every 100ms
    const step = 100 / (duration / interval);
    
    const loadingInterval = setInterval(() => {
        progress += step;
        if (loadingFill) loadingFill.style.width = Math.min(progress, 100) + '%';
        
        if (progress >= 100) {
            clearInterval(loadingInterval);
            
            // Transition to welcome screen
            splashScreen.style.animation = 'fadeOut 0.5s ease forwards';
            
            setTimeout(() => {
                splashScreen.style.display = 'none';
                welcomeScreen.style.display = 'flex';
                welcomeScreen.style.animation = 'fadeIn 0.5s ease';
            }, 500);
        }
    }, interval);
}

// ===== MAIN MENU NAVIGATION =====

// Start Original Hadith Game
function startOriginalGame() {
    playSound('click');
    document.getElementById('welcomeScreen').style.display = 'none';
    document.getElementById('gameContainer').style.display = 'block';
    
    // Create particles
    createParticles();
    
    // Add sound toggle button
    addSoundToggle();
    
    // Add hint button
    addHintButton();
    
    // Initialize game
    shuffledHadiths = shuffleArray(hadiths);
    loadHadith();
    updateProgress();
    updateStats();
}

// Start Educational Project
function startProject(projectNum) {
    playSound('click');
    document.getElementById('welcomeScreen').style.display = 'none';
    
    // Hide all project containers
    document.querySelectorAll('.project-container').forEach(container => {
        container.style.display = 'none';
    });
    
    // Show selected project
    const projectContainer = document.getElementById(`project${projectNum}Container`);
    if (projectContainer) {
        projectContainer.style.display = 'block';
        
        // Add back button sound toggle
        if (!document.getElementById('soundToggle')) {
            addSoundToggle();
        }
    }
}

// Back to Main Menu
function backToMenu() {
    playSound('click');
    
    // Hide all project containers
    document.querySelectorAll('.project-container').forEach(container => {
        container.style.display = 'none';
    });
    
    // Hide game container
    document.getElementById('gameContainer').style.display = 'none';
    document.getElementById('completionScreen').style.display = 'none';
    
    // Show welcome screen (main menu)
    document.getElementById('welcomeScreen').style.display = 'flex';
    
    // Reset game state
    currentHadithIndex = 0;
    score = 0;
    streak = 0;
    maxStreak = 0;
    hintsRemaining = 3;
    answeredHadiths.clear();
    
    // Remove game UI elements
    const soundToggle = document.getElementById('soundToggle');
    const hintContainer = document.getElementById('hintContainer');
    if (soundToggle) soundToggle.remove();
    if (hintContainer) hintContainer.remove();
}

// Back to Menu from Hadith Game
function backToMenuFromGame() {
    playSound('click');
    
    // Hide game container
    document.getElementById('gameContainer').style.display = 'none';
    
    // Show welcome screen
    document.getElementById('welcomeScreen').style.display = 'flex';
    
    // Hide current student display if visible
    hideCurrentStudentDisplay();
    
    // Reset game state
    currentHadithIndex = 0;
    score = 0;
    streak = 0;
    maxStreak = 0;
    hintsRemaining = 3;
    answeredHadiths.clear();
    currentStudent = null;
    competitionMode = false;
    
    // Remove game UI elements
    const soundToggle = document.getElementById('soundToggle');
    const hintContainer = document.getElementById('hintContainer');
    if (soundToggle) soundToggle.remove();
    if (hintContainer) hintContainer.remove();
}

// Initialize on load
window.onload = () => {
    // Create initial particles
    createParticles();

    // Start splash screen
    startSplashScreen();
};

// ===== SECTION NAVIGATION FOR PROJECTS =====
const projectSections = {
    1: 3, // Project 1 has 3 sections
    2: 3, // Project 2 has 3 sections
    3: 4, // Project 3 has 4 sections
    4: 3  // Project 4 has 3 sections
};

let currentSections = {
    1: 0,
    2: 0,
    3: 0,
    4: 0
};

// Show specific section
function showSection(projectNum, sectionIndex) {
    playSound('click');
    const content = document.getElementById(`project${projectNum}Content`);
    const sections = content.querySelectorAll('.content-section');
    const dots = document.getElementById(`project${projectNum}Nav`).querySelectorAll('.nav-dot');
    const counter = document.getElementById(`project${projectNum}Counter`);

    // Hide all sections
    sections.forEach(section => section.classList.remove('active'));
    dots.forEach(dot => dot.classList.remove('active'));

    // Show selected section
    sections[sectionIndex].classList.add('active');
    dots[sectionIndex].classList.add('active');

    // Update counter
    currentSections[projectNum] = sectionIndex;
    counter.textContent = `${sectionIndex + 1} / ${projectSections[projectNum]}`;
}

// Next section
function nextSection(projectNum) {
    const current = currentSections[projectNum];
    const max = projectSections[projectNum] - 1;

    if (current < max) {
        showSection(projectNum, current + 1);
    } else {
        // Show activities when reaching the end
        showActivities(projectNum);
    }
}

// Previous section
function prevSection(projectNum) {
    const current = currentSections[projectNum];

    if (current > 0) {
        showSection(projectNum, current - 1);
    }
}

// Show activities
function showActivities(projectNum) {
    playSound('click');
    document.getElementById(`project${projectNum}Content`).style.display = 'none';
    document.getElementById(`project${projectNum}Activities`).classList.add('active');
    document.getElementById(`project${projectNum}Nav`).style.display = 'none';
}

// Show lesson (back from activities)
function showLesson(projectNum) {
    playSound('click');
    document.getElementById(`project${projectNum}Content`).style.display = 'block';
    document.getElementById(`project${projectNum}Activities`).classList.remove('active');
    document.getElementById(`project${projectNum}Nav`).style.display = 'flex';

    // Reset to first section
    showSection(projectNum, 0);
}

// ===== QUIZ SYSTEM =====
const quizData = {
    1: { // Behavior Modification
        mcq: [
            {
                question: "ما هو تعريف السلوك الاجتماعي؟",
                options: ["كل ما يصدر عن الإنسان من أقوال وأفعال", "الأفعال الظاهرة فقط", "الأقوال الصادرة فقط", "التصرفات المضمرة فقط"],
                correct: 0
            },
            {
                question: "أي من العوامل التالية لا تؤثر في السلوك؟",
                options: ["التربية", "الرفقة", "الطقس", "الإعلام"],
                correct: 2
            },
            {
                question: "ما هو هدف التغافل عن السلوك السلبي؟",
                options: ["معاقبة المنحرف", "ليعيد اكتشاف خطئه بنفسه", "توبيخه أمام الناس", "الإبلاغ عنه"],
                correct: 1
            }
        ],
        tf: [
            { question: "النصيحة هي الخطاب الموجه بقصد التذكير والتعليم", correct: true },
            { question: "الإعلام لا يؤثر في السلوك", correct: false },
            { question: "الصحبة الصالحة تساعد في حماية الفرد", correct: true }
        ],
        matching: {
            items: ["التغافل", "النصيحة", "الصحبة الصالحة", "الترهيب"],
            matches: ["عدم مواجهة المنحرف", "التذكير والتعليم", "حماية الفرد", "التحذير من العاقبة"]
        }
    },
    2: { // Principles & Values
        mcq: [
            {
                question: "ما هو تعريف الصدق؟",
                options: ["مطابقة القول للواقع فقط", "مطابقة القول للواقع ويتجاوز إلى الفعل", "القول الصحيح فقط", "الفعل الصحيح فقط"],
                correct: 1
            },
            {
                question: "ما ثمرة الصدق؟",
                options: ["الثراء السريع", "طرح البركة في المعاملات", "الشهرة", "السلطة"],
                correct: 1
            },
            {
                question: "من هو الواصل حقاً؟",
                options: ["الذي يصل من وصله فقط", "الذي يصل أقاربه وإن قطعوه", "الذي يقطع رحمه", "الذي لا يكافئ"],
                correct: 1
            }
        ],
        tf: [
            { question: "الإصلاح بين الناس يقصد به رفع النزاع", correct: true },
            { question: "مرحلة الوقاية تأتي بعد وقوع الخلاف", correct: false },
            { question: "المكافئ هو الذي يصل من وصله فقط", correct: true }
        ],
        ordering: {
            items: ["الواصل", "المكافئ", "القاطع"],
            correctOrder: [0, 1, 2]
        }
    },
    3: { // Behavioral Purifiers
        mcq: [
            {
                question: "ما هو علاج سوء الظن؟",
                options: ["التواصل الاجتماعي", "التثبت في الأخبار وعدم الاستعجال في الحكم", "الانعزال", "الهجوم على الآخرين"],
                correct: 1
            },
            {
                question: "أي مما يلي من مظاهر الكبر؟",
                options: ["التعاون", "الاستهزاء والسخرية", "التواضع", "المساعدة"],
                correct: 1
            },
            {
                question: "ما أحد أضرار الغش؟",
                options: ["زيادة البركة", "محق البركة في المعاملات", "تحسين السمعة", "زيادة الأصدقاء"],
                correct: 1
            }
        ],
        matching: {
            items: ["سوء الظن", "الكبر", "الحسد", "الغش"],
            matches: ["اعتقاد الشر", "استعظام النفس", "كراهية النعمة", "خلط الجيد بالرديء"]
        }
    },
    4: { // Social Etiquettes
        mcq: [
            {
                question: "متى نؤدي السلام في المجالس؟",
                options: ["عند الدخول فقط", "عند الانصراف فقط", "عند الدخول وعند الانصراف", "لا نؤدي السلام"],
                correct: 2
            },
            {
                question: "ما هدف التهادي بين الجيران؟",
                options: ["المنافسة", "زرع الحب والتآلف", "إظهار الثراء", "الطلب منهم"],
                correct: 1
            },
            {
                question: "ما معنى إماطة الأذى عن الطريق؟",
                options: ["إزالة الزجاج أو الحجر", "المشي بسرعة", "تجاهل الناس", "الجلوس على الطريق"],
                correct: 0
            }
        ],
        matching: {
            items: ["آداب المجالس", "آداب الجوار", "آداب الطريق"],
            matches: ["السلام عند الدخول", "كف الأذى", "إماطة الأذى"]
        }
    }
};

let currentQuiz = null;
let currentQuizType = null;
let currentProject = null;
let quizScore = 0;
let quizIndex = 0;

// Start Quiz with shuffled questions
function startQuiz(projectNum, quizType) {
    playSound('click');
    currentProject = projectNum;
    currentQuizType = quizType;
    quizScore = 0;
    quizIndex = 0;
    matchPairs = 0;
    selectedMatchItem = null;
    
    // Get and shuffle questions
    const originalQuiz = quizData[projectNum][quizType];
    if (quizType === 'matching') {
        currentQuiz = originalQuiz;
    } else {
        // Shuffle questions array
        currentQuiz = shuffleArray([...originalQuiz]);
        
        // For MCQ, also shuffle options
        if (quizType === 'mcq') {
            currentQuiz = currentQuiz.map(q => {
                const shuffledOptions = shuffleArray([...q.options.map((opt, i) => ({ text: opt, originalIndex: i }))]);
                const newCorrectIndex = shuffledOptions.findIndex(opt => opt.originalIndex === q.correct);
                return {
                    question: q.question,
                    options: shuffledOptions.map(opt => opt.text),
                    correct: newCorrectIndex
                };
            });
        }
    }

    // Hide activities and show quiz
    document.getElementById(`project${projectNum}Activities`).classList.remove('active');
    document.getElementById(`project${projectNum}Quiz`).classList.add('active');

    // Initialize quiz progress
    updateQuizProgress();

    // Show first question
    showQuizQuestion();
}

// Update quiz progress dots
function updateQuizProgress() {
    const progress = document.getElementById(`project${currentProject}QuizProgress`);
    const total = currentQuizType === 'matching' ? 1 : (currentQuiz.length || 3);

    progress.innerHTML = '';
    for (let i = 0; i < total; i++) {
        const dot = document.createElement('div');
        dot.className = 'quiz-progress-dot';
        if (i === quizIndex) dot.classList.add('active');
        if (i < quizIndex) dot.classList.add('answered');
        progress.appendChild(dot);
    }
}

// Show quiz question
function showQuizQuestion() {
    const card = document.getElementById(`project${currentProject}QuizCard`);

    if (currentQuizType === 'mcq') {
        const q = currentQuiz[quizIndex];
        card.innerHTML = `
            <h3>سؤال ${quizIndex + 1} من ${currentQuiz.length}</h3>
            <div class="quiz-question">${q.question}</div>
            <div class="quiz-options">
                ${q.options.map((opt, i) => `
                    <button class="quiz-option" onclick="checkMCQAnswer(${i})">${opt}</button>
                `).join('')}
            </div>
        `;
    } else if (currentQuizType === 'tf') {
        const q = currentQuiz[quizIndex];
        card.innerHTML = `
            <h3>سؤال ${quizIndex + 1} من ${currentQuiz.length}</h3>
            <div class="quiz-question">${q.question}</div>
            <div class="tf-container">
                <button class="tf-btn true" onclick="checkTFAnswer(true)">✅ صح</button>
                <button class="tf-btn false" onclick="checkTFAnswer(false)">❌ خطأ</button>
            </div>
        `;
    } else if (currentQuizType === 'matching') {
        showMatchingQuiz();
    }
}

// Check MCQ answer
function checkMCQAnswer(selected) {
    const q = currentQuiz[quizIndex];
    const options = document.querySelectorAll('.quiz-option');

    options.forEach((opt, i) => {
        opt.classList.add('disabled');
        if (i === q.correct) opt.classList.add('correct');
        else if (i === selected) opt.classList.add('wrong');
    });

    if (selected === q.correct) {
        playSound('correct');
        quizScore++;
    } else {
        playSound('wrong');
    }

    setTimeout(nextQuizQuestion, 1500);
}

// Check True/False answer
function checkTFAnswer(selected) {
    const q = currentQuiz[quizIndex];
    const buttons = document.querySelectorAll('.tf-btn');

    buttons.forEach(btn => btn.disabled = true);

    if (selected === q.correct) {
        buttons[selected ? 0 : 1].style.background = '#27ae60';
        playSound('correct');
        quizScore++;
    } else {
        buttons[selected ? 0 : 1].style.background = '#e74c3c';
        buttons[selected ? 1 : 0].style.background = '#27ae60';
        playSound('wrong');
    }

    setTimeout(nextQuizQuestion, 1500);
}

// Show matching quiz with shuffled items
function showMatchingQuiz() {
    const card = document.getElementById(`project${currentProject}QuizCard`);
    const data = currentQuiz;
    
    // Create shuffled arrays preserving original indices
    let shuffledItems = data.items.map((item, index) => ({ text: item, originalIndex: index }));
    let shuffledMatches = data.matches.map((match, index) => ({ text: match, originalIndex: index }));
    
    // Shuffle both arrays randomly
    shuffledItems = shuffleArray(shuffledItems);
    shuffledMatches = shuffleArray(shuffledMatches);
    
    card.innerHTML = `
        <h3>ربط المفاهيم</h3>
        <div class="quiz-question">اربط كل عنصر بالتعريف المناسب (اضغط على العنصر ثم على التعريف المطابق)</div>
        <div class="matching-container">
            <div class="matching-column" id="itemsCol">
                ${shuffledItems.map((item, i) => `
                    <div class="matching-item" data-index="${item.originalIndex}" onclick="selectMatchItem(this)">${item.text}</div>
                `).join('')}
            </div>
            <div class="matching-column" id="matchesCol">
                ${shuffledMatches.map((match, i) => `
                    <div class="matching-item" data-match="${match.originalIndex}" onclick="selectMatchTarget(this)">${match.text}</div>
                `).join('')}
            </div>
        </div>
    `;
}

let selectedMatchItem = null;
let matchPairs = 0;
const pairColors = ['#27ae60', '#3498db', '#e74c3c', '#f39c12', '#9b59b6', '#1abc9c'];

function selectMatchItem(el) {
    if (el.classList.contains('matched')) return;
    document.querySelectorAll('#itemsCol .matching-item').forEach(item => item.classList.remove('selected'));
    el.classList.add('selected');
    selectedMatchItem = el;
}

function selectMatchTarget(el) {
    if (!selectedMatchItem || el.classList.contains('matched')) return;

    const itemIndex = parseInt(selectedMatchItem.dataset.index);
    const matchIndex = parseInt(el.dataset.match);

    if (itemIndex === matchIndex) {
        const color = pairColors[matchPairs % pairColors.length];
        selectedMatchItem.classList.add('matched');
        selectedMatchItem.style.background = color;
        selectedMatchItem.style.color = 'white';
        el.classList.add('matched');
        el.style.background = color;
        el.style.color = 'white';
        matchPairs++;
        playSound('correct');

        if (matchPairs === currentQuiz.items.length) {
            quizScore = currentQuiz.items.length;
            setTimeout(showQuizResult, 1000);
        }
    } else {
        playSound('wrong');
        el.style.animation = 'shake 0.5s';
    }

    selectedMatchItem.classList.remove('selected');
    selectedMatchItem = null;
}

// Next quiz question
function nextQuizQuestion() {
    quizIndex++;

    if (quizIndex < currentQuiz.length) {
        updateQuizProgress();
        showQuizQuestion();
    } else {
        showQuizResult();
    }
}

// Show quiz result
function showQuizResult() {
    const card = document.getElementById(`project${currentProject}QuizCard`);
    const total = currentQuizType === 'matching' ? currentQuiz.items.length : (currentQuiz.length || 1);
    const percentage = Math.round((quizScore / total) * 100);

    let icon = percentage >= 80 ? '🏆' : percentage >= 60 ? '👍' : '📚';
    let message = percentage >= 80 ? 'أحسنت! نتيجة ممتازة' : percentage >= 60 ? 'جيد! يمكنك التحسن' : 'استمر في التعلم!';

    card.innerHTML = `
        <div class="quiz-result">
            <div class="quiz-result-icon">${icon}</div>
            <h3>${message}</h3>
            <p>إجابات صحيحة: ${quizScore} من ${total}</p>
            <div class="quiz-score">${percentage}%</div>
        </div>
    `;

    if (percentage >= 80) {
        playSound('complete');
        createConfetti();
    }
}

// End quiz
function endQuiz(projectNum) {
    playSound('click');
    document.getElementById(`project${projectNum}Quiz`).classList.remove('active');
    document.getElementById(`project${projectNum}Activities`).classList.add('active');
}

// Scroll to content function for main menu
function scrollToContent() {
    playSound('click');
    const welcomeContent = document.querySelector('.welcome-content');
    if (welcomeContent) {
        welcomeContent.scrollTo({ 
            top: welcomeContent.scrollHeight, 
            behavior: 'smooth' 
        });
    }
}

// ===== COMPETITION SYSTEM =====
let students = [];
let currentStudent = null;
let competitionMode = false;
let studentScores = {};
let isTeacherMode = false;

// Initialize competition system
function initCompetitionSystem() {
    // Load saved students from localStorage
    const savedStudents = localStorage.getItem('islamic_app_students');
    if (savedStudents) {
        students = JSON.parse(savedStudents);
    }
    
    // Add teacher button to menu
    const welcomeScreen = document.getElementById('welcomeScreen');
    if (welcomeScreen && !document.getElementById('menuTeacherBtn')) {
        const teacherBtn = document.createElement('button');
        teacherBtn.id = 'menuTeacherBtn';
        teacherBtn.className = 'menu-teacher-btn';
        teacherBtn.innerHTML = '👨‍🏫 لوحة المعلم';
        teacherBtn.onclick = showTeacherPanel;
        welcomeScreen.appendChild(teacherBtn);
    }
    
    // Add settings button to menu
    if (welcomeScreen && !document.getElementById('settingsMenuBtn')) {
        const settingsBtn = document.createElement('button');
        settingsBtn.id = 'settingsMenuBtn';
        settingsBtn.className = 'settings-menu-btn';
        settingsBtn.innerHTML = '⚙️ الإعدادات';
        settingsBtn.onclick = showSettings;
        welcomeScreen.appendChild(settingsBtn);
    }
    
    // Load settings
    loadSettings();
}

// Show student name input modal
function showStudentNameModal() {
    const modal = document.getElementById('studentNameModal');
    const input = document.getElementById('studentNameInput');
    input.value = '';
    modal.style.display = 'flex';
    input.focus();
}

// Close student name modal
function closeStudentModal() {
    document.getElementById('studentNameModal').style.display = 'none';
}

// Confirm student name and start game
function confirmStudentName() {
    const input = document.getElementById('studentNameInput');
    const name = input.value.trim();
    
    if (!name) {
        input.style.borderColor = '#e74c3c';
        setTimeout(() => input.style.borderColor = '', 1000);
        return;
    }
    
    currentStudent = name;
    closeStudentModal();
    
    // Show current student display
    showCurrentStudentDisplay();
    
    // Start the game
    startOriginalGame();
}

// Show current student display in game
function showCurrentStudentDisplay() {
    let display = document.getElementById('currentStudentDisplay');
    if (!display) {
        display = document.createElement('div');
        display.id = 'currentStudentDisplay';
        display.className = 'current-student-display';
        document.body.appendChild(display);
    }
    display.textContent = `👤 ${currentStudent}`;
    display.style.display = 'block';
}

// Hide current student display
function hideCurrentStudentDisplay() {
    const display = document.getElementById('currentStudentDisplay');
    if (display) display.style.display = 'none';
}

// Show teacher panel
function showTeacherPanel() {
    playSound('click');
    const panel = document.getElementById('teacherPanel');
    panel.style.display = 'block';
    renderStudentsList();
}

// Close teacher panel
function closeTeacherPanel() {
    document.getElementById('teacherPanel').style.display = 'none';
}

// Add new student
function addStudent() {
    const input = document.getElementById('newStudentName');
    const name = input.value.trim();
    
    if (!name) return;
    
    if (!students.find(s => s.name === name)) {
        students.push({ name, selected: false, score: 0, grade: null });
        saveStudents();
        input.value = '';
        renderStudentsList();
        playSound('correct');
    } else {
        input.style.borderColor = '#e74c3c';
        setTimeout(() => input.style.borderColor = '', 1000);
    }
}

// Delete student
function deleteStudent(name) {
    students = students.filter(s => s.name !== name);
    saveStudents();
    renderStudentsList();
    playSound('click');
}

// Toggle student selection
function toggleStudentSelection(name) {
    const student = students.find(s => s.name === name);
    if (student) {
        student.selected = !student.selected;
        renderStudentsList();
    }
}

// Render students list in teacher panel
function renderStudentsList() {
    const container = document.getElementById('studentsList');
    if (!container) return;
    
    if (students.length === 0) {
        container.innerHTML = '<p style="text-align: center; color: #999; padding: 20px;">لا يوجد طلاب. أضف طالباً جديداً.</p>';
        return;
    }
    
    container.innerHTML = students.map(student => `
        <div class="student-item ${student.selected ? 'selected' : ''}">
            <input type="checkbox" ${student.selected ? 'checked' : ''} onchange="toggleStudentSelection('${student.name}')">
            <span class="student-name">${student.name}</span>
            <button class="delete-student" onclick="deleteStudent('${student.name}')">🗑️</button>
        </div>
    `).join('');
}

// Save students to localStorage
function saveStudents() {
    localStorage.setItem('islamic_app_students', JSON.stringify(students));
}

// Start competition mode
function startCompetition() {
    const selectedStudents = students.filter(s => s.selected);
    
    if (selectedStudents.length === 0) {
        alert('الرجاء اختيار طالب واحد على الأقل');
        return;
    }
    
    competitionMode = true;
    isTeacherMode = false;
    
    // Reset scores
    selectedStudents.forEach(s => {
        s.score = 0;
        s.grade = null;
    });
    
    // Start with first student
    currentStudent = selectedStudents[0].name;
    studentScores[currentStudent] = 0;
    
    closeTeacherPanel();
    document.getElementById('welcomeScreen').style.display = 'none';
    showCurrentStudentDisplay();
    startOriginalGame();
    
    playSound('click');
}

// Show leaderboard
function showLeaderboard() {
    playSound('click');
    closeTeacherPanel();
    
    const screen = document.getElementById('leaderboardScreen');
    const table = document.getElementById('leaderboardTable');
    const grading = document.getElementById('teacherGrading');
    
    // Sort students by score
    const sortedStudents = [...students].sort((a, b) => (b.score || 0) - (a.score || 0));
    
    if (sortedStudents.length === 0) {
        table.innerHTML = '<p style="text-align: center; padding: 40px;">لا توجد نتائج بعد</p>';
    } else {
        table.innerHTML = sortedStudents.map((student, index) => {
            const rank = index + 1;
            const rankEmoji = rank === 1 ? '🥇' : rank === 2 ? '🥈' : rank === 3 ? '🥉' : `#${rank}`;
            const topClass = rank <= 3 ? `top-${rank}` : '';
            const grade = student.grade ? `<span class="leaderboard-grade">${student.grade}</span>` : '';
            
            return `
                <div class="leaderboard-entry ${topClass}">
                    <span class="leaderboard-rank">${rankEmoji}</span>
                    <span class="leaderboard-name">${student.name}</span>
                    <span class="leaderboard-score">${student.score || 0} نقطة</span>
                    ${grade}
                </div>
            `;
        }).join('');
    }
    
    // Show grading controls only in teacher mode or after competition
    grading.style.display = 'block';
    
    screen.style.display = 'block';
}

// Assign grades to top 3 students
function assignGrades() {
    const grade1 = parseInt(document.getElementById('grade1').value) || 100;
    const grade2 = parseInt(document.getElementById('grade2').value) || 90;
    const grade3 = parseInt(document.getElementById('grade3').value) || 80;
    
    const sortedStudents = [...students].sort((a, b) => (b.score || 0) - (a.score || 0));
    
    sortedStudents.forEach((student, index) => {
        if (index === 0) student.grade = grade1;
        else if (index === 1) student.grade = grade2;
        else if (index === 2) student.grade = grade3;
    });
    
    saveStudents();
    showLeaderboard();
    playSound('complete');
    createConfetti();
}

// Reset competition
function resetCompetition() {
    if (!confirm('هل أنت متأكد من إعادة تعيين المسابقة؟ سيتم مسح جميع النقاط.')) return;
    
    students.forEach(s => {
        s.score = 0;
        s.grade = null;
        s.selected = false;
    });
    
    saveStudents();
    renderStudentsList();
    competitionMode = false;
    currentStudent = null;
    studentScores = {};
    
    playSound('click');
}

// Show teacher panel from leaderboard
function showTeacherPanelFromLeaderboard() {
    document.getElementById('leaderboardScreen').style.display = 'none';
    showTeacherPanel();
}

// Override showCompletion to handle competition mode
const originalShowCompletion = window.showCompletion;
window.showCompletion = function() {
    originalShowCompletion();
    
    if (competitionMode && currentStudent) {
        // Save student score
        const student = students.find(s => s.name === currentStudent);
        if (student) {
            student.score = score;
            saveStudents();
        }
        
        // Check if there are more students
        const selectedStudents = students.filter(s => s.selected);
        const currentIndex = selectedStudents.findIndex(s => s.name === currentStudent);
        
        if (currentIndex < selectedStudents.length - 1) {
            // More students to play
            const nextBtn = document.querySelector('.restart-btn');
            if (nextBtn) {
                nextBtn.textContent = `الطالب التالي: ${selectedStudents[currentIndex + 1].name} ←`;
                nextBtn.onclick = function() {
                    currentStudent = selectedStudents[currentIndex + 1].name;
                    hideCurrentStudentDisplay();
                    showCurrentStudentDisplay();
                    restartApp();
                };
            }
        } else {
            // All students finished - show leaderboard
            const nextBtn = document.querySelector('.restart-btn');
            if (nextBtn) {
                nextBtn.textContent = '🏆 عرض النتائج والدرجات';
                nextBtn.onclick = function() {
                    document.getElementById('completionScreen').style.display = 'none';
                    showLeaderboard();
                };
            }
        }
    }
};

// Override startOriginalGame to show name input first
const originalStartGame = window.startOriginalGame;
window.startOriginalGame = function() {
    if (competitionMode && !currentStudent) {
        showStudentNameModal();
    } else {
        hideCurrentStudentDisplay();
        originalStartGame();
        if (competitionMode) {
            showCurrentStudentDisplay();
        }
    }
};

// Initialize on load
window.addEventListener('load', initCompetitionSystem);

// ===== SETTINGS FUNCTIONS =====
let appSettings = {
    sound: true,
    effects: true,
    hints: true
};

function loadSettings() {
    const saved = localStorage.getItem('islamic_app_settings');
    if (saved) {
        appSettings = JSON.parse(saved);
    }
    
    // Update toggle states
    const soundToggle = document.getElementById('soundToggle');
    const effectsToggle = document.getElementById('effectsToggle');
    const hintsToggle = document.getElementById('hintsToggle');
    
    if (soundToggle) soundToggle.checked = appSettings.sound;
    if (effectsToggle) effectsToggle.checked = appSettings.effects;
    if (hintsToggle) hintsToggle.checked = appSettings.hints;
    
    // Apply settings
    soundEnabled = appSettings.sound;
}

function saveSettings() {
    localStorage.setItem('islamic_app_settings', JSON.stringify(appSettings));
}

function showSettings() {
    playSound('click');
    document.getElementById('settingsScreen').style.display = 'flex';
}

function closeSettings() {
    document.getElementById('settingsScreen').style.display = 'none';
}

function toggleSoundSetting() {
    appSettings.sound = document.getElementById('soundToggle').checked;
    soundEnabled = appSettings.sound;
    saveSettings();
    playSound('click');
}

function toggleEffectsSetting() {
    appSettings.effects = document.getElementById('effectsToggle').checked;
    saveSettings();
    playSound('click');
}

function toggleHintsSetting() {
    appSettings.hints = document.getElementById('hintsToggle').checked;
    saveSettings();
    playSound('click');
}

function clearAllStudents() {
    if (!confirm('هل أنت متأكد من مسح جميع بيانات الطلاب؟ لا يمكن التراجع عن هذا الإجراء.')) return;
    
    students = [];
    localStorage.removeItem('islamic_app_students');
    saveSettings();
    
    playSound('complete');
    alert('✅ تم مسح جميع بيانات الطلاب بنجاح');
}

// ===== APP INFO FUNCTIONS =====
function showAppInfo() {
    playSound('click');
    document.getElementById('infoScreen').style.display = 'flex';
}

function closeAppInfo() {
    document.getElementById('infoScreen').style.display = 'none';
}
