const database = {
    mechanics: [
        { q: "Плотность (обозначение)", a: ["ρ", "p"] },
        { q: "Ускорение (ед. изм.)", a: ["м/с²", "м/с2"] },
        { q: "Сила (ед. изм.)", a: ["Н", "Ньютон"] },
        { q: "Второй закон Ньютона", a: ["F=ma", "F=am"] },
        { q: "Импульс тела (формула)", a: ["p=mv", "p=vm"] },
        { q: "Давление (обозначение)", a: ["p"] },
        { q: "Работа силы (формула)", a: ["A=Fs", "A=Fs*cos", "A=Fs*cosa"] },
        { q: "Кинетическая энергия", a: ["Ek=mv²/2", "E=mv²/2", "mv²/2"] },
        { q: "Потенциальная энергия", a: ["Ep=mgh", "mgh"] },
        { q: "Период колебаний (обозначение)", a: ["T"] },
        { q: "Частота (ед. изм.)", a: ["Гц", "Герц"] },
        { q: "Сила трения (формула)", a: ["F=μN"] }
    ],
    thermo: [
        { q: "Количество вещества (обозначение)", a: ["ν"] },
        { q: "Количество вещества (ед. изм.)", a: ["моль"] },
        { q: "Уравнение Менделеева-Клапейрона", a: ["PV=νRT"] },
        { q: "КПД (обозначение)", a: ["η"] },
        { q: "Температура в СИ (ед. изм.)", a: ["К", "Кельвин"] },
        { q: "Удельная теплоемкость (ед. изм.)", a: ["Дж/(кг*К)", "Дж/кг*К"] },
        { q: "Внутренняя энергия газа (формула)", a: [ "U=3/2νRT"] },
        { q: "Первый закон термодинамики", a: ["Q=ΔU+A", "Q=dU+A"] },
        { q: "Удельная теплота плавления (обозначение)", a: ["λ", "Лямбда"] },
        { q: "Постоянная Больцмана (обозначение)", a: ["k"] },
        { q: "Давление газа (МКТ)", a: ["p=nkT"] }
    ],
    electrodynamics: [
        { q: "Сила тока (ед. изм.)", a: ["А", "Ампер"] },
        { q: "Напряжение (обозначение)", a: ["U"] },
        { q: "Сопротивление (ед. изм.)", a: ["Ом"] },
        { q: "Закон Ома (формула)", a: ["I=U/R", "U=IR", "R=U/I"] },
        { q: "Мощность тока (формула)", a: ["P=UI", "P=IU"] },
        { q: "Закон Джоуля-Ленца", a: ["Q=I²Rt", "Q=I2Rt"] },
        { q: "Электроемкость (ед. изм.)", a: ["Ф", "Фарад"] },
        { q: "Магнитная индукция (ед. изм.)", a: ["Тл", "Тесла"] },
        { q: "Закон Кулона (формула)", a: ["F=kqq/r²", "F=kqq/r2"] },
        { q: "Потокосцепление / Магнитный поток (обозначение)", a: ["Ф"] },
        { q: "Индуктивность (ед. изм.)", a: ["Гн", "Генри"] }
    ],
    optics: [
        { q: "Энергия кванта (формула)", a: ["E=hν", "E=hv"] },
        { q: "Оптическая сила линзы (ед. изм.)", a: ["дптр", "диоптрия"] },
        { q: "Длина волны (обозначение)", a: ["λ"] },
        { q: "Показатель преломления (обозначение)", a: ["n"] },
        { q: "Масса фотона (формула)", a: ["m=hν/c²", "m=hv/c2"] },
        { q: "Скорость света в вакууме (обозначение)", a: ["c"] },
        { q: "Постоянная Планка (обозначение)", a: ["h"] },
        { q: "Формула тонкой линзы", a: ["1/F=1/d+1/f"] },
        { q: "Уравнение Эйнштейна для фотоэффекта", a: ["hν=A+Ek", "hv=A+E", "hc/λ=A+E"] },
        { q: "Работа выхода (обозначение)", a: ["A"] },
        { q: "Оптическая сила (обозначение)", a: ["D"] }
    ]
};


let currentQuestions = [];
let currentIndex = 0;
let score = 0;
let errors = [];

function startApp(mode) {
    if (mode === 'all') {
        currentQuestions = Object.values(database).flat();
    } else {
        currentQuestions = [...database[mode]];
    }

    currentQuestions.sort(() => Math.random() - 0.5);
    currentQuestions = currentQuestions.slice(0, 10);

    currentIndex = 0;
    score = 0;
    errors = [];

    document.getElementById('menu').classList.add('hidden');
    document.getElementById('quiz').classList.remove('hidden');

    updateUI();
}

function updateUI() {
    const total = currentQuestions.length;
    document.getElementById('progress-text').innerText = `Вопрос ${currentIndex} из ${total}`;
    document.getElementById('progress-bar').style.width = (currentIndex / total) * 100 + "%";

    if (currentIndex < total) {
        document.getElementById('question-text').innerText = currentQuestions[currentIndex].q;
        document.getElementById('answer-input').value = '';
        document.getElementById('feedback').innerText = '';
        document.getElementById('answer-input').focus();
    } else {
        showResults();
    }
}

document.getElementById('submit-btn').onclick = function() {
    const inputField = document.getElementById('answer-input');
    const userVal = inputField.value.trim().toLowerCase().replace(/\s+/g, '');
    const correctVariants = currentQuestions[currentIndex].a;

    const isCorrect = correctVariants.some(v => 
        v.toLowerCase().replace(/\s+/g, '') === userVal
    );

    if (isCorrect) {
        score++;
        document.getElementById('feedback').innerHTML = "<span style='color:#34a853'>Верно! 🎉</span>";
    } else {
        errors.push({ 
            q: currentQuestions[currentIndex].q, 
            a: correctVariants[0], 
            u: userVal || "пусто" 
        });
        document.getElementById('feedback').innerHTML = "<span style='color:#d93025'>Ошибка!</span>";
    }

    currentIndex++;
    this.disabled = true;
    setTimeout(() => {
        this.disabled = false;
        updateUI();
    }, 1200);
};

function insertSymbol(s) {
    const input = document.getElementById('answer-input');
    input.value += s;
    input.focus();
}

function showResults() {
    const quiz = document.getElementById('quiz');
    const percent = (score / currentQuestions.length) * 100;
    let msg = percent === 100 ? "Вы гений физики! ⚡" : percent >= 70 ? "Отличный результат! 🧠" : "Нужно еще потренироваться. 📖";

    let html = `<h2>Ваш результат: ${score} из 10</h2><p><b>${msg}</b></p>`;
    if (errors.length > 0) {
        html += "<div style='margin: 15px 0'><h3>Где вы ошиблись:</h3>";
        errors.forEach(e => {
            html += `<div class='error-item'><b>${e.q}</b><br>Ваш: ${e.u} | Верно: <b>${e.a}</b></div>`;
        });
        html += "</div>";
    }
    html += `<button onclick="location.reload()" style="width:100%; background:#70757a">В главное меню</button>`;
    quiz.innerHTML = html;
}
