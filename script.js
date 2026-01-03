let currentCategory = '';
let currentAge = '';
let currentLevel = 1;
let currentCorrectAnswer = '';

const ages = ["2-4", "4-6", "6-8", "8-10", "12-14", "14-16", "18-20", "22-24"];

// Создание кнопок возраста
const ageGrid = document.getElementById('age-buttons');
ages.forEach(age => {
    const btn = document.createElement('button');
    btn.innerText = age;
    btn.onclick = () => selectAge(age);
    ageGrid.appendChild(btn);
});

function updateTheme(age) {
    const body = document.getElementById('body-theme');
    const ageVal = parseInt(age.split('-')[0]);

    body.className = ''; // Очистка
    if (ageVal <= 6) body.classList.add('theme-kids');
    else if (ageVal <= 16) body.classList.add('theme-teen');
    else body.classList.add('theme-adult');
}

function selectCategory(cat) {
    currentCategory = cat;
    document.getElementById('category-screen').classList.add('hidden');
    document.getElementById('age-screen').classList.remove('hidden');
}

function selectAge(age) {
    currentAge = age;
    updateTheme(age);
    document.getElementById('age-screen').classList.add('hidden');
    document.getElementById('game-screen').classList.remove('hidden');
    generateTask();
}

function generateTask() {
    const visual = document.getElementById('visual-area');
    const task = document.getElementById('task-text');
    const input = document.getElementById('answer-input');
    document.getElementById('level-num').innerText = currentLevel;
    
    input.value = '';
    visual.innerText = '';
    
    let ageIdx = ages.indexOf(currentAge) + 1;

    if (currentCategory === 'math') {
        let max = ageIdx * 10;
        let a = Math.floor(Math.random() * max);
        let b = Math.floor(Math.random() * max);
        currentCorrectAnswer = (a + b).toString();
        task.innerText = `Сколько будет ${a} + ${b}?`;
    } 
    else if (currentCategory === 'letters') {
        const words = ["СЛОН", "РОБОТ", "КОСМОС", "МАТРИЦА", "КРИПТОГРАФИЯ", "АЛГОРИТМ"];
        let word = words[Math.min(ageIdx, words.length - 1)];
        currentCorrectAnswer = word.toLowerCase();
        visual.innerText = word.split('').sort(() => Math.random() - 0.5).join('');
        task.innerText = "Расставь буквы правильно:";
    }
    else {
        task.innerText = "Логическая задача: Что больше 5 или " + ageIdx + "?";
        currentCorrectAnswer = (5 > ageIdx) ? "5" : ageIdx.toString();
    }
}

function checkAnswer() {
    const ans = document.getElementById('answer-input').value.toLowerCase().trim();
    const feed = document.getElementById('feedback');

    if (ans === currentCorrectAnswer) {
        feed.innerText = "⭐ Отлично!";
        feed.style.color = "var(--accent)";
        setTimeout(() => {
            currentLevel++;
            feed.innerText = "";
            generateTask();
        }, 1000);
    } else {
        feed.innerText = "❌ Ошибка";
        feed.style.color = "red";
    }
}
