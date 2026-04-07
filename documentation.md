# 📚 تعلم الأخلاق الإسلامية - دليل تطوير شامل

> تطبيق تعليمي تفاعلي لتعليم الأخلاق الإسلامية مع نظام مسابقات وإدارة طلاب متكامل

---

## 📋 نظرة عامة

تطبيق ويب متكامل يتكون من:
- **4 وحدات تعليمية** (مشاريع) مع محتوى تعليمي وتقييمات
- **لعبة الأحاديث التفاعلية** مع نظام نقاط وسلاسل
- **نظام مسابقات متكامل** مع إدارة طلاب ولوحة متصدرين
- **شاشة إعدادات** مع خيارات تخصيص متعددة
- **واجهة أنيقة** مع تأثيرات بصرية وصوتية

---

## 🗂️ هيكل الملفات

```
project/
├── index.html          # الصفحة الرئيسية + جميع الشاشات
├── styles.css          # جميع أنماط CSS
├── script.js           # جميع منطق JavaScript
├── data.js             # بيانات الأحاديث والأسئلة
└── README.md           # هذا الملف
```

---

## 🏗️ الهيكل العام للـ HTML

### الشاشات الرئيسية:

1. **splash-screen** - شاشة البداية المتحركة (10-15 ثانية)
2. **welcome-screen** - القائمة الرئيسية مع الوحدات الأربع
3. **settings-screen** - شاشة الإعدادات
4. **info-screen** - شاشة معلومات التطبيق
5. **game-container** - حاوية لعبة الأحاديث
6. **completion-screen** - شاشة إنهاء اللعبة
7. **project-container (1-4)** - حاويات الوحدات التعليمية
8. **teacher-panel** - لوحة المعلم
9. **leaderboard-screen** - لوحة المتصدرين
10. **studentNameModal** - نموذج إدخال اسم الطالب

---

## 🎨 نظام CSS الرئيسي

### المتغيرات الأساسية:
```css
:root {
    --primary: #2c3e50;
    --secondary: #3498db;
    --accent: #e74c3c;
    --success: #27ae60;
    --warning: #f39c12;
    --dark-bg: #1a1a2e;
    --card-bg: rgba(255, 255, 255, 0.95);
    --text-light: #2c3e50;
    --text-dark: #ffffff;
    --shadow-soft: 0 10px 40px rgba(0, 0, 0, 0.1);
    --shadow-medium: 0 15px 35px rgba(0, 0, 0, 0.2);
    --shadow-hard: 0 20px 60px rgba(0, 0, 0, 0.3);
    --glow-success: 0 0 30px rgba(39, 174, 96, 0.5);
    --glow-error: 0 0 30px rgba(231, 76, 60, 0.5);
}
```

### الأنماط الرئيسية:

#### 1. Splash Screen Animation
```css
.splash-screen {
    position: fixed;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background: linear-gradient(135deg, #1a1a2e 0%, #16213e 50%, #0f3460 100%);
    display: flex;
    align-items: center;
    justify-content: center;
    z-index: 9999;
}

.splash-content {
    text-align: center;
    color: #ffd700;
}

.splash-loading-bar {
    width: 300px;
    height: 6px;
    background: rgba(255, 215, 0, 0.2);
    border-radius: 3px;
    overflow: hidden;
    margin: 30px auto;
}

.splash-progress {
    height: 100%;
    background: linear-gradient(90deg, #ffd700, #ffed4e);
    border-radius: 3px;
    animation: loadingProgress 12s ease-in-out forwards;
}
```

#### 2. Welcome Screen & Menu
```css
.welcome-screen {
    position: fixed;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    display: flex;
    align-items: center;
    justify-content: center;
    z-index: 1000;
    background: linear-gradient(135deg, var(--dark-bg) 0%, #16213e 100%);
}

.welcome-content {
    text-align: center;
    padding: 50px;
    max-width: 700px;
    max-height: 90vh;
    overflow-y: auto;
    scrollbar-width: thin;
    scrollbar-color: rgba(255,215,0,0.3) transparent;
}

.welcome-title {
    font-size: 2.5em;
    color: #ffd700;
    margin-bottom: 20px;
    text-shadow: 0 0 30px rgba(255, 215, 0, 0.5);
}

.menu-grid {
    display: grid;
    grid-template-columns: repeat(2, 1fr);
    gap: 20px;
    margin-top: 30px;
}

.menu-card {
    background: rgba(255, 255, 255, 0.1);
    backdrop-filter: blur(10px);
    border-radius: 20px;
    padding: 30px;
    cursor: pointer;
    transition: all 0.3s ease;
    border: 2px solid rgba(255, 255, 255, 0.1);
}

.menu-card:hover {
    transform: translateY(-5px);
    background: rgba(255, 255, 255, 0.2);
    box-shadow: 0 20px 40px rgba(0, 0, 0, 0.3);
}

/* ألوان مختلفة لكل بطاقة */
.menu-card.original { border-color: rgba(255, 215, 0, 0.5); }
.menu-card.project1 { border-color: rgba(231, 76, 60, 0.5); }
.menu-card.project2 { border-color: rgba(52, 152, 219, 0.5); }
.menu-card.project3 { border-color: rgba(39, 174, 96, 0.5); }
.menu-card.project4 { border-color: rgba(155, 89, 182, 0.5); }
```

#### 3. Game Container Styles
```css
.game-container {
    max-width: 900px;
    margin: 0 auto;
    padding: 20px;
    position: relative;
    z-index: 1;
}

.game-header {
    display: flex;
    justify-content: space-between;
    margin-bottom: 30px;
    gap: 15px;
}

.stat-box {
    background: rgba(255, 255, 255, 0.95);
    padding: 15px 25px;
    border-radius: 15px;
    text-align: center;
    box-shadow: var(--shadow-soft);
    flex: 1;
}

.stat-icon {
    font-size: 1.5em;
    display: block;
    margin-bottom: 5px;
}

.stat-label {
    font-size: 0.9em;
    color: #666;
    display: block;
}

.stat-value {
    font-size: 1.8em;
    font-weight: bold;
    color: var(--primary);
}

/* 3D Flip Card */
.hadith-card {
    perspective: 1000px;
    width: 100%;
    max-width: 600px;
    margin: 0 auto 30px;
    height: 300px;
}

.card-inner {
    position: relative;
    width: 100%;
    height: 100%;
    text-align: center;
    transition: transform 0.8s cubic-bezier(0.175, 0.885, 0.32, 1.275);
    transform-style: preserve-3d;
}

.card-inner.flipped {
    transform: rotateY(180deg);
}

.card-front, .card-back {
    position: absolute;
    width: 100%;
    height: 100%;
    backface-visibility: hidden;
    border-radius: 20px;
    padding: 30px;
    box-shadow: var(--shadow-medium);
}

.card-front {
    background: linear-gradient(135deg, #fff 0%, #f8f9fa 100%);
    color: var(--text-light);
}

.card-back {
    background: linear-gradient(135deg, var(--secondary) 0%, #2980b9 100%);
    color: white;
    transform: rotateY(180deg);
}

.hadith-text {
    font-size: 1.3em;
    line-height: 1.8;
    font-style: italic;
    color: var(--primary);
}

.topic-text {
    margin-top: 20px;
    padding: 10px 20px;
    background: rgba(255, 215, 0, 0.2);
    border-radius: 25px;
    display: inline-block;
    color: var(--primary);
    font-weight: bold;
}
```

#### 4. Project Container (Educational Units)
```css
.project-container {
    max-width: 900px;
    margin: 0 auto;
    padding: 20px;
    display: none;
}

.project-container.active {
    display: block;
}

.project-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 30px;
    padding: 20px;
    background: rgba(255, 255, 255, 0.95);
    border-radius: 15px;
    box-shadow: var(--shadow-soft);
}

.project-title {
    font-size: 1.8em;
    color: var(--primary);
}

/* Section Navigation Dots */
.project-nav {
    display: flex;
    justify-content: center;
    gap: 10px;
    margin-bottom: 20px;
    flex-wrap: wrap;
}

.nav-dot {
    width: 12px;
    height: 12px;
    border-radius: 50%;
    background: rgba(255, 255, 255, 0.3);
    cursor: pointer;
    transition: all 0.3s ease;
}

.nav-dot.active {
    background: #ffd700;
    transform: scale(1.3);
    box-shadow: 0 0 15px rgba(255, 215, 0, 0.5);
}

.section-counter {
    color: rgba(255, 255, 255, 0.9);
    font-size: 1em;
    margin-right: 15px;
}

/* Content Sections */
.content-section {
    display: none;
    background: rgba(255, 255, 255, 0.95);
    border-radius: 20px;
    padding: 30px;
    margin-bottom: 20px;
    box-shadow: var(--shadow-medium);
    animation: fadeIn 0.5s ease;
}

.content-section.active {
    display: block;
}

.section-title {
    font-size: 1.5em;
    color: var(--primary);
    margin-bottom: 20px;
    padding-bottom: 10px;
    border-bottom: 3px solid #ffd700;
}

.content-text {
    font-size: 1.1em;
    line-height: 2;
    color: #444;
    text-align: justify;
}
```

#### 5. Quiz Styles
```css
.quiz-container {
    display: none;
}

.quiz-container.active {
    display: block;
}

.quiz-progress {
    display: flex;
    justify-content: center;
    gap: 8px;
    margin-bottom: 20px;
    flex-wrap: wrap;
}

.progress-dot {
    width: 10px;
    height: 10px;
    border-radius: 50%;
    background: rgba(255, 255, 255, 0.3);
    transition: all 0.3s ease;
}

.progress-dot.active {
    background: #ffd700;
    transform: scale(1.2);
}

.progress-dot.correct {
    background: #27ae60;
}

.progress-dot.wrong {
    background: #e74c3c;
}

.quiz-card {
    background: rgba(255, 255, 255, 0.95);
    border-radius: 20px;
    padding: 30px;
    box-shadow: var(--shadow-medium);
}

.quiz-question {
    font-size: 1.2em;
    color: var(--primary);
    margin-bottom: 25px;
    line-height: 1.6;
}

/* MCQ Options */
.quiz-options {
    display: flex;
    flex-direction: column;
    gap: 12px;
}

.quiz-option {
    padding: 15px 20px;
    background: #f8f9fa;
    border: 2px solid #e0e0e0;
    border-radius: 12px;
    cursor: pointer;
    transition: all 0.3s ease;
    font-size: 1.1em;
}

.quiz-option:hover {
    background: #e3f2fd;
    border-color: var(--secondary);
    transform: translateX(-5px);
}

.quiz-option.correct {
    background: #c8e6c9;
    border-color: #4caf50;
    color: #2e7d32;
}

.quiz-option.wrong {
    background: #ffcdd2;
    border-color: #f44336;
    color: #c62828;
}

/* True/False */
.tf-container {
    display: flex;
    gap: 20px;
    justify-content: center;
}

.tf-btn {
    padding: 20px 50px;
    font-size: 1.3em;
    border: none;
    border-radius: 15px;
    cursor: pointer;
    transition: all 0.3s ease;
}

.tf-btn.true {
    background: #c8e6c9;
    color: #2e7d32;
}

.tf-btn.false {
    background: #ffcdd2;
    color: #c62828;
}

/* Matching Game */
.matching-container {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 30px;
}

.matching-column {
    display: flex;
    flex-direction: column;
    gap: 10px;
}

.matching-item {
    padding: 15px;
    background: #f8f9fa;
    border: 2px solid #e0e0e0;
    border-radius: 10px;
    cursor: pointer;
    transition: all 0.3s ease;
    text-align: center;
    font-size: 1em;
}

.matching-item:hover {
    border-color: var(--secondary);
    transform: scale(1.02);
}

.matching-item.selected {
    border-color: #ffd700;
    background: rgba(255, 215, 0, 0.2);
    box-shadow: 0 0 15px rgba(255, 215, 0, 0.3);
}

.matching-item.matched {
    cursor: default;
}
```

#### 6. Competition System Styles
```css
/* Student Name Modal */
.modal-overlay {
    position: fixed;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background: rgba(0, 0, 0, 0.8);
    backdrop-filter: blur(5px);
    display: flex;
    align-items: center;
    justify-content: center;
    z-index: 1000;
}

.modal-content {
    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
    padding: 40px;
    border-radius: 20px;
    text-align: center;
    max-width: 400px;
    width: 90%;
    box-shadow: 0 20px 60px rgba(0, 0, 0, 0.3);
}

.modal-content h2 {
    color: white;
    margin-bottom: 15px;
    font-size: 1.8em;
}

.modal-content input {
    width: 100%;
    padding: 15px 20px;
    border: none;
    border-radius: 10px;
    font-size: 1.1em;
    text-align: center;
    margin-bottom: 20px;
    background: rgba(255, 255, 255, 0.95);
}

/* Teacher Panel */
.teacher-panel {
    position: fixed;
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%);
    background: white;
    border-radius: 20px;
    width: 90%;
    max-width: 600px;
    max-height: 80vh;
    overflow-y: auto;
    z-index: 1001;
    box-shadow: 0 20px 60px rgba(0, 0, 0, 0.3);
}

.panel-header {
    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
    color: white;
    padding: 20px 30px;
    border-radius: 20px 20px 0 0;
    display: flex;
    justify-content: space-between;
    align-items: center;
}

.students-list {
    max-height: 200px;
    overflow-y: auto;
    border: 1px solid #e0e0e0;
    border-radius: 10px;
    padding: 10px;
}

.student-item {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 12px;
    border-bottom: 1px solid #f0f0f0;
}

.student-item.selected {
    background: rgba(102, 126, 234, 0.1);
    border-radius: 8px;
}

/* Leaderboard */
.leaderboard-screen {
    position: fixed;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background: linear-gradient(135deg, var(--dark-bg) 0%, #16213e 50%, #0f3460 100%);
    z-index: 999;
    overflow-y: auto;
    padding: 40px 20px;
}

.leaderboard-table {
    background: rgba(255, 255, 255, 0.95);
    border-radius: 20px;
    overflow: hidden;
    margin-bottom: 30px;
}

.leaderboard-entry {
    display: flex;
    align-items: center;
    padding: 20px 30px;
    border-bottom: 1px solid #f0f0f0;
    transition: all 0.3s ease;
}

.leaderboard-entry.top-1 {
    background: linear-gradient(90deg, rgba(255, 215, 0, 0.2) 0%, transparent 100%);
}

.leaderboard-entry.top-2 {
    background: linear-gradient(90deg, rgba(192, 192, 192, 0.2) 0%, transparent 100%);
}

.leaderboard-entry.top-3 {
    background: linear-gradient(90deg, rgba(205, 127, 50, 0.2) 0%, transparent 100%);
}

.leaderboard-rank {
    font-size: 2em;
    margin-left: 15px;
    width: 50px;
    text-align: center;
}

.leaderboard-name {
    flex: 1;
    font-size: 1.3em;
    font-weight: bold;
    color: #333;
}

.leaderboard-score {
    font-size: 1.5em;
    color: #667eea;
    font-weight: bold;
}

.leaderboard-grade {
    margin-right: 20px;
    padding: 8px 20px;
    background: #27ae60;
    color: white;
    border-radius: 20px;
    font-weight: bold;
}

/* Current Student Display */
.current-student-display {
    position: fixed;
    top: 20px;
    right: 20px;
    background: rgba(255, 255, 255, 0.95);
    padding: 12px 20px;
    border-radius: 25px;
    font-size: 1.1em;
    color: #667eea;
    font-weight: bold;
    z-index: 100;
    box-shadow: 0 5px 20px rgba(0, 0, 0, 0.1);
}

/* Settings & Info Buttons */
.menu-teacher-btn {
    position: fixed;
    top: 20px;
    left: 20px;
    padding: 12px 20px;
    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
    color: white;
    border: none;
    border-radius: 25px;
    cursor: pointer;
    font-size: 1em;
    z-index: 100;
    box-shadow: 0 5px 20px rgba(102, 126, 234, 0.4);
}

.settings-menu-btn {
    position: fixed;
    bottom: 20px;
    left: 20px;
    padding: 12px 20px;
    background: rgba(255, 255, 255, 0.15);
    color: white;
    border: 2px solid rgba(255, 255, 255, 0.3);
    border-radius: 25px;
    cursor: pointer;
    font-size: 1em;
    z-index: 100;
    backdrop-filter: blur(10px);
}
```

#### 7. Toggle Switches
```css
.toggle-switch {
    position: relative;
    display: inline-block;
    width: 50px;
    height: 26px;
}

.toggle-switch input {
    opacity: 0;
    width: 0;
    height: 0;
}

.toggle-slider {
    position: absolute;
    cursor: pointer;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background-color: #ccc;
    transition: .3s;
    border-radius: 26px;
}

.toggle-slider:before {
    position: absolute;
    content: "";
    height: 18px;
    width: 18px;
    left: 4px;
    bottom: 4px;
    background-color: white;
    transition: .3s;
    border-radius: 50%;
}

input:checked + .toggle-slider {
    background-color: #667eea;
}

input:checked + .toggle-slider:before {
    transform: translateX(24px);
}
```

---

## ⚡ JavaScript Systems

### 1. Splash Screen System
```javascript
function startSplashScreen() {
    const splash = document.getElementById('splashScreen');
    const welcome = document.getElementById('welcomeScreen');
    const progress = document.querySelector('.splash-progress');
    
    splash.style.display = 'flex';
    welcome.style.display = 'none';
    
    // Animate progress bar over 12 seconds
    setTimeout(() => {
        progress.style.width = '100%';
    }, 100);
    
    // Hide splash and show welcome after 12s
    setTimeout(() => {
        splash.style.display = 'none';
        welcome.style.display = 'flex';
        createParticles();
    }, 12000);
}
```

### 2. Sound System (Web Audio API)
```javascript
let soundEnabled = true;

const soundEffects = {
    correct: { frequency: 800, duration: 200, type: 'sine' },
    wrong: { frequency: 200, duration: 300, type: 'sawtooth' },
    streak: { frequency: 1000, duration: 400, type: 'sine' },
    hint: { frequency: 600, duration: 150, type: 'sine' },
    click: { frequency: 400, duration: 100, type: 'sine' },
    complete: { frequency: 1200, duration: 500, type: 'sine' }
};

function playSound(type) {
    if (!soundEnabled) return;
    
    const audioContext = new (window.AudioContext || window.webkitAudioContext)();
    const sound = soundEffects[type];
    
    const oscillator = audioContext.createOscillator();
    const gainNode = audioContext.createGain();
    
    oscillator.connect(gainNode);
    gainNode.connect(audioContext.destination);
    
    oscillator.frequency.value = sound.frequency;
    oscillator.type = sound.type;
    
    gainNode.gain.setValueAtTime(0.3, audioContext.currentTime);
    gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + sound.duration / 1000);
    
    oscillator.start(audioContext.currentTime);
    oscillator.stop(audioContext.currentTime + sound.duration / 1000);
}
```

### 3. Particle System
```javascript
function createParticles() {
    const container = document.getElementById('particles-container');
    if (!container) return;
    
    container.innerHTML = '';
    
    for (let i = 0; i < 50; i++) {
        const particle = document.createElement('div');
        particle.className = 'particle';
        particle.style.left = Math.random() * 100 + '%';
        particle.style.width = Math.random() * 5 + 3 + 'px';
        particle.style.height = particle.style.width;
        particle.style.animationDelay = Math.random() * 15 + 's';
        particle.style.animationDuration = Math.random() * 10 + 15 + 's';
        container.appendChild(particle);
    }
}
```

### 4. Confetti System
```javascript
function createConfetti() {
    const container = document.getElementById('confetti-container');
    if (!container) return;
    
    const colors = ['#ffd700', '#ff6b6b', '#4ecdc4', '#45b7d1', '#96ceb4', '#ffeaa7'];
    
    for (let i = 0; i < 100; i++) {
        const confetti = document.createElement('div');
        confetti.className = 'confetti';
        confetti.style.left = Math.random() * 100 + '%';
        confetti.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
        confetti.style.animationDelay = Math.random() * 3 + 's';
        confetti.style.animationDuration = Math.random() * 3 + 2 + 's';
        container.appendChild(confetti);
    }
    
    setTimeout(() => {
        container.innerHTML = '';
    }, 6000);
}
```

### 5. Competition System
```javascript
let students = [];
let currentStudent = null;
let competitionMode = false;
let studentScores = {};

// Initialize and load from localStorage
function initCompetitionSystem() {
    const savedStudents = localStorage.getItem('islamic_app_students');
    if (savedStudents) {
        students = JSON.parse(savedStudents);
    }
}

function saveStudents() {
    localStorage.setItem('islamic_app_students', JSON.stringify(students));
}

// Show student name input before starting game
function showStudentNameModal() {
    const modal = document.getElementById('studentNameModal');
    const input = document.getElementById('studentNameInput');
    input.value = '';
    modal.style.display = 'flex';
    input.focus();
}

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
    showCurrentStudentDisplay();
    startOriginalGame();
}

// Teacher Panel Functions
function showTeacherPanel() {
    const panel = document.getElementById('teacherPanel');
    panel.style.display = 'block';
    renderStudentsList();
}

function addStudent() {
    const input = document.getElementById('newStudentName');
    const name = input.value.trim();
    
    if (!name) return;
    if (!students.find(s => s.name === name)) {
        students.push({ name, selected: false, score: 0, grade: null });
        saveStudents();
        input.value = '';
        renderStudentsList();
    }
}

function toggleStudentSelection(name) {
    const student = students.find(s => s.name === name);
    if (student) {
        student.selected = !student.selected;
        renderStudentsList();
    }
}

// Start Competition
function startCompetition() {
    const selectedStudents = students.filter(s => s.selected);
    
    if (selectedStudents.length === 0) {
        alert('الرجاء اختيار طالب واحد على الأقل');
        return;
    }
    
    competitionMode = true;
    selectedStudents.forEach(s => {
        s.score = 0;
        s.grade = null;
    });
    
    currentStudent = selectedStudents[0].name;
    closeTeacherPanel();
    showCurrentStudentDisplay();
    startOriginalGame();
}

// Show Leaderboard with Grading
function showLeaderboard() {
    const sortedStudents = [...students].sort((a, b) => (b.score || 0) - (a.score || 0));
    
    // Render entries with medals for top 3
    const table = document.getElementById('leaderboardTable');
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

// Assign Grades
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
    createConfetti();
}
```

### 6. Quiz System with Shuffling
```javascript
// Shuffle array function
function shuffleArray(array) {
    const newArray = [...array];
    for (let i = newArray.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [newArray[i], newArray[j]] = [newArray[j], newArray[i]];
    }
    return newArray;
}

// Start Quiz with shuffled questions
function startQuiz(projectNum, quizType) {
    currentProject = projectNum;
    currentQuizType = quizType;
    quizScore = 0;
    quizIndex = 0;
    matchPairs = 0;
    selectedMatchItem = null;
    
    const originalQuiz = quizData[projectNum][quizType];
    
    if (quizType === 'matching') {
        currentQuiz = originalQuiz;
    } else {
        // Shuffle questions array
        currentQuiz = shuffleArray([...originalQuiz]);
        
        // For MCQ, also shuffle options and update correct index
        if (quizType === 'mcq') {
            currentQuiz = currentQuiz.map(q => {
                const shuffledOptions = shuffleArray(
                    q.options.map((opt, i) => ({ text: opt, originalIndex: i }))
                );
                const newCorrectIndex = shuffledOptions.findIndex(
                    opt => opt.originalIndex === q.correct
                );
                return {
                    question: q.question,
                    options: shuffledOptions.map(opt => opt.text),
                    correct: newCorrectIndex
                };
            });
        }
    }
    
    showQuizQuestion();
}

// Show Matching Quiz with Shuffled Items
function showMatchingQuiz() {
    const card = document.getElementById(`project${currentProject}QuizCard`);
    const data = currentQuiz;
    
    // Create shuffled arrays preserving original indices
    let shuffledItems = data.items.map((item, index) => ({ 
        text: item, 
        originalIndex: index 
    }));
    let shuffledMatches = data.matches.map((match, index) => ({ 
        text: match, 
        originalIndex: index 
    }));
    
    // Shuffle both arrays randomly
    shuffledItems = shuffleArray(shuffledItems);
    shuffledMatches = shuffleArray(shuffledMatches);
    
    card.innerHTML = `
        <h3>ربط المفاهيم</h3>
        <div class="quiz-question">اربط كل عنصر بالتعريف المناسب</div>
        <div class="matching-container">
            <div class="matching-column" id="itemsCol">
                ${shuffledItems.map(item => `
                    <div class="matching-item" 
                         data-index="${item.originalIndex}" 
                         onclick="selectMatchItem(this)">
                        ${item.text}
                    </div>
                `).join('')}
            </div>
            <div class="matching-column" id="matchesCol">
                ${shuffledMatches.map(match => `
                    <div class="matching-item" 
                         data-match="${match.originalIndex}" 
                         onclick="selectMatchTarget(this)">
                        ${match.text}
                    </div>
                `).join('')}
            </div>
        </div>
    `;
}

// Match Selection with Color Coding
let selectedMatchItem = null;
let matchPairs = 0;
const pairColors = ['#27ae60', '#3498db', '#e74c3c', '#f39c12', '#9b59b6', '#1abc9c'];

function selectMatchItem(el) {
    if (el.classList.contains('matched')) return;
    
    if (selectedMatchItem) {
        selectedMatchItem.classList.remove('selected');
    }
    
    selectedMatchItem = el;
    el.classList.add('selected');
    playSound('click');
}

function selectMatchTarget(el) {
    if (!selectedMatchItem || el.classList.contains('matched')) return;
    
    const itemIndex = parseInt(selectedMatchItem.dataset.index);
    const matchIndex = parseInt(el.dataset.match);
    
    if (itemIndex === matchIndex) {
        // Correct match - apply unique color
        const color = pairColors[matchPairs % pairColors.length];
        selectedMatchItem.classList.add('matched');
        selectedMatchItem.style.background = color;
        selectedMatchItem.style.color = 'white';
        el.classList.add('matched');
        el.style.background = color;
        el.style.color = 'white';
        
        matchPairs++;
        selectedMatchItem = null;
        playSound('correct');
        
        if (matchPairs === currentQuiz.items.length) {
            quizScore = currentQuiz.items.length;
            setTimeout(showQuizResult, 1000);
        }
    } else {
        // Wrong match
        playSound('wrong');
        el.style.animation = 'shake 0.5s';
        setTimeout(() => {
            el.style.animation = '';
        }, 500);
    }
}
```

### 7. Settings System
```javascript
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
    
    // Update toggles
    document.getElementById('soundToggle').checked = appSettings.sound;
    document.getElementById('effectsToggle').checked = appSettings.effects;
    document.getElementById('hintsToggle').checked = appSettings.hints;
    
    soundEnabled = appSettings.sound;
}

function saveSettings() {
    localStorage.setItem('islamic_app_settings', JSON.stringify(appSettings));
}

function showSettings() {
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
```

### 8. Game Completion with Competition Flow
```javascript
// Override showCompletion for competition mode
window.showCompletion = function() {
    // Original completion logic
    showCompletionOriginal();
    
    if (competitionMode && currentStudent) {
        // Save student score
        const student = students.find(s => s.name === currentStudent);
        if (student) {
            student.score = score;
            saveStudents();
        }
        
        // Check if more students
        const selectedStudents = students.filter(s => s.selected);
        const currentIndex = selectedStudents.findIndex(s => s.name === currentStudent);
        
        if (currentIndex < selectedStudents.length - 1) {
            // More students - show next button
            const nextBtn = document.querySelector('.restart-btn');
            nextBtn.textContent = `الطالب التالي: ${selectedStudents[currentIndex + 1].name} ←`;
            nextBtn.onclick = function() {
                currentStudent = selectedStudents[currentIndex + 1].name;
                restartApp();
            };
        } else {
            // All done - show leaderboard
            const nextBtn = document.querySelector('.restart-btn');
            nextBtn.textContent = '🏆 عرض النتائج والدرجات';
            nextBtn.onclick = function() {
                document.getElementById('completionScreen').style.display = 'none';
                showLeaderboard();
            };
        }
    }
};
```

---

## 📊 بنية بيانات الأسئلة (data.js)

### 1. بيانات الأحاديث (لعبة الأحاديث)
```javascript
const hadiths = [
    {
        hadith: "الْكَلِمَتَانِ الْخَفِيفَتَانِ عَلَى اللِّسَانِ، الثَّقِيلَتَانِ فِي الْمِيزَانِ، حَبِيبَتَانِ إِلَى الرَّحْمَنِ: سُبْحَانَ اللَّهِ وَبِحَمْدِهِ، سُبْحَانَ اللَّهِ الْعَظِيمِ",
        topic: "ذكر الله",
        examples: [
            { text: "قول: سبحان الله وبحمده 100 مرة يومياً", correct: true, explanation: "فضل هذه الكلمة عظيم في الميزان" },
            { text: "الاستهزاء بالأذكار", correct: false, explanation: "من السخرية بالدين" },
            { text: "تعليم الأطفال الأذكار من الصغر", correct: true, explanation: "تربية على الذكر" },
            { text: "الغفلة عن ذكر الله طوال اليوم", correct: false, explanation: "الغفلة من الشيطان" }
        ]
    },
    // ... more hadiths
];
```

### 2. بيانات اختبارات الوحدات
```javascript
const quizData = {
    1: { // Project 1 - Behavior Modification
        mcq: [
            {
                question: "ما هو المقصود بالإخلاص في العمل؟",
                options: [
                    "العمل بسرعة", 
                    "العمل لوجه الله دون رياء", 
                    "العمل للحصول على المال فقط", 
                    "العمل أمام الناس فقط"
                ],
                correct: 1
            }
            // ... more questions
        ],
        truefalse: [
            { question: "النية الصالحة تحول العادات إلى عبادات", answer: true },
            // ... more
        ],
        matching: {
            items: ["الصدق", "الأمانة", "الإخلاص"],
            matches: ["قول الحق", "حفظ الأمانات", "العمل لله"]
        }
    },
    // ... projects 2-4
};
```

---

## 🎯 أنظمة التفاعل الرئيسية

| النظام | الوظيفة | الملف |
|--------|---------|-------|
| Splash Screen | شاشة البداية المتحركة | index.html + CSS |
| Sound System | أصوات تفاعلية | script.js (Web Audio API) |
| Particle System | تأثيرات خلفية متحركة | script.js + CSS |
| Confetti System | احتفال عند الإنجاز | script.js |
| 3D Flip Card | بطاقة الحديث المتحركة | CSS transforms |
| Competition System | إدارة المسابقات والطلاب | script.js + localStorage |
| Quiz System | أنظمة اختبار متعددة | script.js + data.js |
| Settings System | إعدادات التطبيق | script.js + localStorage |
| Shuffling System | تخريب الأسئلة عشوائياً | script.js |

---

## 💾 localStorage Keys

| المفتاح | البيانات |
|---------|----------|
| `islamic_app_students` | قائمة الطلاب والنقاط والدرجات |
| `islamic_app_settings` | إعدادات الصوت والتأثيرات والتلميحات |

---

## 🎨 مخطط الألوان

| العنصر | اللون | الاستخدام |
|--------|-------|-----------|
| الخلفية الداكنة | `#1a1a2e` | خلفية التطبيق |
| الذهبي | `#ffd700` | العناوين والتمييز |
| الأزرق | `#667eea` | الأزرار والتفاعل |
| الأخضر | `#27ae60` | الصحة والنجاح |
| الأحمر | `#e74c3c` | الخطأ والتحذير |
| الأبيض الشفاف | `rgba(255,255,255,0.95)` | بطاقات المحتوى |

---

## 📱 الميزات التفاعلية

### 1. تأثيرات بصرية
- جسيمات ذهبية متحركة في الخلفية
- أوراق konfetti عند الإنجاز
- اهتزاز (shake) عند الإجابة الخاطئة
- توهج (glow) عند الإجابة الصحيحة
- انقلاب 3D للبطاقات
- تكبير/تصغير عند المرور على العناصر

### 2. تأثيرات صوتية
- صوت نجاح (800Hz)
- صوت خطأ (200Hz)
- صوت سلسلة إجابات (1000Hz)
- صوت انتهاء اللعبة (1200Hz)
- صوت نقرة (400Hz)

### 3. رسوم متحركة
- `@keyframes fadeIn` - ظهور تدريجي
- `@keyframes float` - طفو الجسيمات
- `@keyframes bounce` - ارتداد
- `@keyframes patternRotate` - دوران (تم إزالتها)
- `@keyframes shake` - اهتزاز
- `@keyframes confettiFall` - سقوط الأوراق

---

## 🔧 تعليمات التطوير

### لإضافة وحدة تعليمية جديدة:
1. أضف HTML جديد في `index.html` مع class `project-container`
2. أضف CSS للمشروع الجديد في `styles.css`
3. أضف بيانات الأسئلة في `quizData` في `data.js`
4. أضف أزرار التنقل في `index.html`

### لإضافة نوع سؤال جديد:
1. أنشئ دالة عرض جديدة في `script.js`
2. أضف CSS للتنسيق في `styles.css`
3. أضف معالج للإجابة

### لتعديل الألوان:
1. غير متغيرات CSS في `:root`
2. أعد تحميل الصفحة

---

## ⚠️ ملاحظات مهمة

1. **لا يوجد backend** - جميع البيانات تُخزن في localStorage
2. **متطلبات الصوت** - يتطلب تفاعل المستخدم أولاً
3. **دعم اللغة العربية** - الاتجاه RTL مضمن في CSS
4. **التصميم المتجاوب** - يعمل على مختلف أحجام الشاشات
5. **الجسيمات** - قد تؤثر على الأداء على الأجهزة الضعيفة

---

**تم التطوير بواسطة: محمد إبراهيم حسن - Hilex Developer**
**تحت إشراف: أ. عبد الكريم رضي سلمان درباس**
**الجهة: مدرسة الجابرية الصناعية للبنين - قسم التربية الإسلامية**

© 2025 - جميع الحقوق محفوظة
