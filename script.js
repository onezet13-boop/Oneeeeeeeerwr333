// ===== Генерация снежинок — красивый фон =====
const snowfallContainer = document.querySelector('.snowfall');
const isMobile = window.innerWidth <= 480;
const flakeCount = isMobile ? 40 : 80;

for (let i = 0; i < flakeCount; i++) {
    const flake = document.createElement('div');
    flake.className = 'snowflake';
    const size = Math.random() * 6 + 3;
    flake.style.setProperty('--size', size + 'px');
    flake.style.left = Math.random() * 100 + '%';
    flake.style.setProperty('--opacity', (Math.random() * 0.5 + 0.3).toFixed(2));
    flake.style.setProperty('--duration', (Math.random() * 15 + 10) + 's');
    flake.style.setProperty('--delay', (Math.random() * 20) + 's');
    flake.style.setProperty('--drift', (Math.random() * 80 - 40) + 'px');
    snowfallContainer.appendChild(flake);
}

// ===== Конфетти — оптимизированный =====
const confettiContainer = document.querySelector('.confetti-container');
const confettiColors = ['#ffd76e', '#ff8ac4', '#5ee7ff', '#6bcb77', '#c77dff'];
const confettiCount = isMobile ? 15 : 30;

for (let i = 0; i < confettiCount; i++) {
    const el = document.createElement('div');
    el.className = 'confetti ' + (Math.random() > 0.5 ? 'square' : 'circle');
    el.style.left = Math.random() * 100 + '%';
    el.style.backgroundColor = confettiColors[Math.floor(Math.random() * confettiColors.length)];
    el.style.animationDuration = (Math.random() * 10 + 12) + 's';
    el.style.animationDelay = (Math.random() * 20) + 's';
    const s = Math.random() * 4 + 5;
    el.style.width = s + 'px';
    el.style.height = s + 'px';
    confettiContainer.appendChild(el);
}

// ===== Гирлянда — оптимизированный =====
const lights = document.querySelectorAll('.light');
const lightCount = isMobile ? 12 : 20;
lights.forEach((light, i) => {
    light.style.display = i < lightCount ? '' : 'none';
    light.style.setProperty('--delay', (i * 0.2) + 's');
});

// ===== Состояние выбора =====
let selectedCard = null;
let lastTrigger = null;

function selectCard(card) {
    // Убираем предыдущий выбор
    if (selectedCard && selectedCard !== card) {
        selectedCard.classList.remove('is-selected');
        const prevBtn = selectedCard.querySelector('.card-btn');
        if (prevBtn) {
            const isCustom = selectedCard.classList.contains('card-custom');
            prevBtn.innerHTML = '<span class="btn-text">' + (isCustom ? 'Мечтаю!' : 'Хочу!') + '</span><span class="btn-shine"></span>';
            prevBtn.style.background = '';
        }
    }

    // Выбираем новую
    card.classList.add('is-selected');
    selectedCard = card;

    const btn = card.querySelector('.card-btn');
    if (btn) {
        btn.innerHTML = '<span class="btn-text">✓ Выбрано</span><span class="btn-shine"></span>';
        btn.style.background = 'linear-gradient(135deg, #43e97b, #38f9d7)';
    }

    // Показываем кнопку "Перевыбрать"
    const resetBtn = document.getElementById('resetBtn');
    if (resetBtn) resetBtn.hidden = false;
}

function resetSelection() {
    if (selectedCard) {
        selectedCard.classList.remove('is-selected');
        const btn = selectedCard.querySelector('.card-btn');
        if (btn) {
            const isCustom = selectedCard.classList.contains('card-custom');
            btn.innerHTML = '<span class="btn-text">' + (isCustom ? 'Мечтаю!' : 'Хочу!') + '</span><span class="btn-shine"></span>';
            btn.style.background = '';
        }
        selectedCard = null;
    }

    localStorage.removeItem('newYearChoice');
    const resetBtn = document.getElementById('resetBtn');
    if (resetBtn) resetBtn.hidden = true;
}

// ===== Кнопка "Перевыбрать" =====
const resetBtn = document.getElementById('resetBtn');
if (resetBtn) {
    resetBtn.addEventListener('click', resetSelection);
}
const cardData = {
    'Вечерняя прогулка': {
        icon: '🌃',
        description: 'Город, украшенный огнями, горячий какао и уютные разговоры под звёздами',
        color: '#00bfff'
    },
    'Ресторан': {
        icon: '🍷',
        description: 'Изысканный ужин, шампанское и атмосфера настоящего праздника',
        color: '#ff69b4'
    },
    'Кино': {
        icon: '🎬',
        description: 'Тёплый плед, любимые фильмы и самый уютный вечер в моей жизни',
        color: '#ffd700'
    },
    'Свой вариант': {
        icon: '💭',
        description: 'Индивидуальный план для незабываемого вечера',
        color: '#da70f2'
    }
};

// ===== Модальное окно =====
const modalOverlay = document.getElementById('modalOverlay');
const modalClose = document.getElementById('modalClose');
const modalIcon = document.getElementById('modalIcon');
const modalTitle = document.getElementById('modalTitle');
const modalDescription = document.getElementById('modalDescription');

function showModal(name, customText) {
    const data = cardData[name];
    if (!data) return;

    modalIcon.textContent = data.icon;
    modalTitle.textContent = name;
    modalDescription.textContent = customText || data.description;
    modalOverlay.style.setProperty('--modal-color', data.color);
    modalOverlay.classList.add('active');

    localStorage.setItem('newYearChoice', JSON.stringify({
        name: name,
        customText: customText || '',
        timestamp: Date.now()
    }));
}

function hideModal() {
    modalOverlay.classList.remove('active');
}

if (modalClose) {
    modalClose.addEventListener('click', hideModal);
}

if (modalOverlay) {
    modalOverlay.addEventListener('click', (e) => {
        if (e.target === modalOverlay) hideModal();
    });
}

// ===== Кнопки =====
document.addEventListener('click', function(e) {
    const btn = e.target.closest('.card-btn');
    if (!btn) return;
    if (modalOverlay.classList.contains('active')) return;

    const card = btn.closest('.card');
    if (!card) return;

    const name = card.querySelector('h3').textContent;

    let customText = '';
    if (card.classList.contains('card-custom')) {
        const input = card.querySelector('.custom-input');
        customText = input.value.trim();
        if (customText) {
            cardData['Свой вариант'].description = customText;
        }
    }

    // Выбираем карточку
    selectCard(card);

    // Показываем модалку
    showModal(name, customText);
});

// ===== Показываем сохранённый выбор при загрузке =====
setTimeout(() => {
    const saved = localStorage.getItem('newYearChoice');
    if (saved) {
        try {
            const data = JSON.parse(saved);
            if (data.name) {
                const cards = document.querySelectorAll('.card');
                cards.forEach(card => {
                    const cardName = card.querySelector('h3').textContent;
                    if (cardName === data.name) {
                        selectCard(card);
                        if (card.classList.contains('card-custom') && data.customText) {
                            const input = card.querySelector('.custom-input');
                            if (input) input.value = data.customText;
                        }
                        showModal(data.name, data.customText || '');
                    }
                });
            }
        } catch (e) {
            console.log('No saved choice');
        }
    }
}, 800);
