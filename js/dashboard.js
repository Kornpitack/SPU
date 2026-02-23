/* ============================================
   FreshEcoCleanFuture — Dashboard Logic
   Charts, Stats, Badges, Gamification Display
   ============================================ */

document.addEventListener('DOMContentLoaded', () => {
    initDashboard();
});

function initDashboard() {
    loadDashboardStats();
    loadWeeklyChart();
    loadCategoryChart();
    loadBadges();
    animateStats();
}

function loadDashboardStats() {
    const stats = GamificationSystem.getStats();
    const userData = GamificationSystem.getUserData();

    // Welcome
    const welcome = document.getElementById('welcomeName');
    if (welcome) welcome.textContent = userData.name || 'นักผจญภัย';

    const welcomeAvatar = document.getElementById('welcomeAvatar');
    if (welcomeAvatar) welcomeAvatar.textContent = userData.avatar || '🧑‍🌾';

    // Stats
    setStatValue('statLevel', stats.level);
    setStatValue('statCarbon', `${(stats.totalCarbonSaved || 0).toFixed(1)} kg`);
    setStatValue('statStreak', `${stats.streak} วัน`);
    setStatValue('statQuests', stats.questsCompleted);

    // Level progress
    const levelBadge = document.getElementById('levelBadge');
    if (levelBadge) levelBadge.textContent = `LV.${stats.level}`;

    const levelTitle = document.getElementById('levelTitle');
    if (levelTitle) levelTitle.textContent = getLevelTitle(stats.level);

    const xpText = document.getElementById('xpText');
    if (xpText) xpText.textContent = `${stats.xp} / ${stats.xpNeeded} XP`;

    const xpFill = document.getElementById('xpProgressFill');
    if (xpFill) {
        setTimeout(() => {
            xpFill.style.width = `${(stats.xp / stats.xpNeeded) * 100}%`;
        }, 300);
    }

    // Coins
    const coinDisplay = document.getElementById('dashCoins');
    if (coinDisplay) coinDisplay.textContent = stats.coins;
}

function setStatValue(id, value) {
    const el = document.getElementById(id);
    if (el) el.textContent = value;
}

function getLevelTitle(level) {
    if (level >= 25) return '🏆 ตำนานสีเขียว';
    if (level >= 20) return '👑 ราชาแห่งโลกเขียว';
    if (level >= 15) return '🦸 ฮีโร่สิ่งแวดล้อม';
    if (level >= 10) return '⚔️ นักรบคาร์บอนต่ำ';
    if (level >= 5) return '🌿 ผู้พิทักษ์ป่า';
    return '🌱 ผู้เริ่มต้น';
}

function loadWeeklyChart() {
    const ctx = document.getElementById('weeklyChart');
    if (!ctx || typeof Chart === 'undefined') return;

    // Get daily logs from localStorage
    const logs = JSON.parse(localStorage.getItem('ecoDailyLogs') || '{}');
    const labels = [];
    const data = [];

    for (let i = 6; i >= 0; i--) {
        const d = new Date();
        d.setDate(d.getDate() - i);
        const dateStr = d.toISOString().split('T')[0];
        const dayNames = ['อา.', 'จ.', 'อ.', 'พ.', 'พฤ.', 'ศ.', 'ส.'];
        labels.push(dayNames[d.getDay()]);
        data.push(logs[dateStr]?.totalCarbon || Math.random() * 5 + 2); // Demo data if empty
    }

    new Chart(ctx, {
        type: 'line',
        data: {
            labels,
            datasets: [{
                label: 'Carbon Footprint (kg CO₂)',
                data,
                borderColor: '#2D6A4F',
                backgroundColor: 'rgba(45, 106, 79, 0.1)',
                fill: true,
                tension: 0.4,
                pointBackgroundColor: '#2D6A4F',
                pointBorderColor: '#fff',
                pointBorderWidth: 2,
                pointRadius: 5,
                pointHoverRadius: 7
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: { display: false }
            },
            scales: {
                y: {
                    beginAtZero: true,
                    grid: { color: 'rgba(0,0,0,0.05)' },
                    ticks: { font: { family: 'Outfit' } }
                },
                x: {
                    grid: { display: false },
                    ticks: { font: { family: 'Outfit' } }
                }
            }
        }
    });
}

function loadCategoryChart() {
    const ctx = document.getElementById('categoryChart');
    if (!ctx || typeof Chart === 'undefined') return;

    new Chart(ctx, {
        type: 'doughnut',
        data: {
            labels: ['🍽️ อาหาร', '🚗 เดินทาง', '⚡ ไฟฟ้า', '🛒 สินค้า'],
            datasets: [{
                data: [35, 30, 25, 10],
                backgroundColor: [
                    '#52B788',
                    '#48CAE4',
                    '#FFD60A',
                    '#FF6B6B'
                ],
                borderWidth: 3,
                borderColor: '#fff'
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    position: 'bottom',
                    labels: {
                        padding: 15,
                        font: { family: 'Outfit', size: 12 },
                        usePointStyle: true
                    }
                }
            }
        }
    });
}

function loadBadges() {
    const container = document.getElementById('badgesGrid');
    if (!container) return;

    const stats = GamificationSystem.getStats();
    const userBadges = stats.badges.map(b => b.id);

    container.innerHTML = GamificationSystem.badges.map(badge => `
    <div class="badge-item ${userBadges.includes(badge.id) ? 'unlocked' : 'locked'}" 
         title="${badge.desc}" data-tooltip="${badge.desc}">
      <span class="badge-icon">${badge.name.split(' ')[0]}</span>
      <span class="badge-name">${badge.name.split(' ').slice(1).join(' ')}</span>
    </div>
  `).join('');
}

function animateStats() {
    document.querySelectorAll('.stat-card').forEach((card, i) => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(20px)';
        setTimeout(() => {
            card.style.transition = 'all 0.5s ease';
            card.style.opacity = '1';
            card.style.transform = 'translateY(0)';
        }, i * 100 + 200);
    });
}
