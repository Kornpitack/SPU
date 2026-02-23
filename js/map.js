/* ============================================
   FreshEcoCleanFuture — Map Logic
   Google Maps embed + environmental issues
   ============================================ */

document.addEventListener('DOMContentLoaded', () => {
    initMap();
});

function initMap() {
    loadMapEmbed();
    loadIssueCards();
    setupSidebar();
}

function loadMapEmbed() {
    const mapArea = document.getElementById('mapFrame');
    if (!mapArea) return;

    // Embed the user's custom Google My Maps
    mapArea.src = 'https://www.google.com/maps/d/embed?mid=1xTkNSL_9_3uLoJzdRte5WvzAlbYp1Qo&ehbc=2E312F';
}

/* ── Environmental Issues Data ── */
const environmentalIssues = [
    {
        id: 1,
        title: '🗑️ ถังขยะเต็มล้น',
        location: 'บริเวณตลาดนัด',
        severity: 'critical',
        description: 'ถังขยะในบริเวณตลาดนัดเต็มและมีกลิ่นเหม็น ต้องการการจัดเก็บเร่งด่วน',
        quest: 'ภารกิจ: แยกขยะช่วยชุมชน',
        xp: 30,
        coins: 15
    },
    {
        id: 2,
        title: '🏭 คลองน้ำเสีย',
        location: 'คลองข้างหมู่บ้าน',
        severity: 'critical',
        description: 'น้ำในคลองมีสีดำ กลิ่นเหม็น สันนิษฐานว่ามีการปล่อยน้ำเสียจากโรงงาน',
        quest: 'ภารกิจ: รายงานแหล่งน้ำเสีย',
        xp: 50,
        coins: 25
    },
    {
        id: 3,
        title: '💧 น้ำขังสะสม',
        location: 'ซอยใกล้โรงเรียน',
        severity: 'warning',
        description: 'น้ำขังหลังฝนตก ทำให้ยุงลายวางไข่ เสี่ยงต่อโรคไข้เลือดออก',
        quest: 'ภารกิจ: กำจัดแหล่งเพาะพันธุ์ยุง',
        xp: 25,
        coins: 10
    },
    {
        id: 4,
        title: '🚬 มลพิษทางอากาศ',
        location: 'ถนนหลักหน้าหมู่บ้าน',
        severity: 'warning',
        description: 'ควันจากรถยนต์และการเผาในช่วงเย็น ค่า PM2.5 สูงกว่ามาตรฐาน',
        quest: 'ภารกิจ: ใช้จักรยาน 1 สัปดาห์',
        xp: 40,
        coins: 20
    },
    {
        id: 5,
        title: '🌳 พื้นที่ป่าถูกบุกรุก',
        location: 'ป่าชุมชนฝั่งตะวันออก',
        severity: 'critical',
        description: 'มีการตัดไม้ทำลายป่าในพื้นที่ป่าชุมชน ส่งผลต่อระบบนิเวศ',
        quest: 'ภารกิจ: ปลูกต้นไม้ 5 ต้น',
        xp: 60,
        coins: 30
    },
    {
        id: 6,
        title: '♻️ จุดรีไซเคิลขาดแคลน',
        location: 'บริเวณชุมชนเมือง',
        severity: 'info',
        description: 'ไม่มีจุดรับรีไซเคิลใกล้ชุมชน ทำให้ผู้คนไม่แยกขยะ',
        quest: 'ภารกิจ: แยกขยะรีไซเคิล 1 สัปดาห์',
        xp: 20,
        coins: 10
    },
    {
        id: 7,
        title: '🦠 จุดเสี่ยงสะสมเชื้อโรค',
        location: 'ตลาดสดเก่า',
        severity: 'warning',
        description: 'พื้นที่ตลาดสดเก่าไม่ได้ทำความสะอาดสม่ำเสมอ มีเสี่ยงเรื่องสุขอนามัย',
        quest: 'ภารกิจ: ร่วม Big Cleaning Day',
        xp: 35,
        coins: 15
    },
    {
        id: 8,
        title: '🔊 มลพิษทางเสียง',
        location: 'บริเวณถนนวงแหวน',
        severity: 'info',
        description: 'เสียงจากการก่อสร้างและจราจรหนาแน่น ส่งผลกระทบต่อผู้อยู่อาศัย',
        quest: 'ภารกิจ: รณรงค์ลดเสียงในชุมชน',
        xp: 15,
        coins: 8
    }
];

function loadIssueCards() {
    const container = document.getElementById('issueCards');
    if (!container) return;

    container.innerHTML = environmentalIssues.map(issue => `
    <div class="issue-card" onclick="showIssueDetail(${issue.id})">
      <div class="issue-header">
        <span class="issue-title">${issue.title}</span>
        <span class="issue-severity ${issue.severity}">${issue.severity === 'critical' ? '🔴 วิกฤต' :
            issue.severity === 'warning' ? '🟡 เตือน' : '🔵 ทั่วไป'
        }</span>
      </div>
      <p class="issue-desc">📍 ${issue.location} — ${issue.description}</p>
      <div class="issue-quest">
        <span>⚔️ ${issue.quest}</span>
        <span style="margin-left:auto">+${issue.xp} XP</span>
      </div>
    </div>
  `).join('');
}

function showIssueDetail(issueId) {
    const issue = environmentalIssues.find(i => i.id === issueId);
    if (!issue) return;

    // Create modal
    const modal = document.createElement('div');
    modal.className = 'issue-modal';
    modal.style.cssText = `
    position: fixed; top: 0; left: 0; right: 0; bottom: 0;
    background: rgba(0,0,0,0.5); z-index: 999;
    display: flex; align-items: center; justify-content: center;
    padding: 20px; backdrop-filter: blur(4px);
  `;

    modal.innerHTML = `
    <div style="
      background: white; border-radius: 20px; padding: 32px;
      max-width: 450px; width: 100%; box-shadow: 0 16px 48px rgba(0,0,0,0.2);
      animation: bounceIn 0.4s ease;">
      <div style="text-align:center; margin-bottom:20px;">
        <span style="font-size:3rem; display:block; margin-bottom:12px;">${issue.title.split(' ')[0]}</span>
        <h3 style="font-size:1.3rem;">${issue.title}</h3>
        <span class="badge badge-${issue.severity === 'critical' ? 'red' : issue.severity === 'warning' ? 'gold' : 'blue'}"
              style="margin-top:8px; display:inline-block;">
          ${issue.severity === 'critical' ? '🔴 วิกฤต' : issue.severity === 'warning' ? '🟡 เตือน' : '🔵 ทั่วไป'}
        </span>
      </div>
      <p style="color:#607A72; margin-bottom:16px;">📍 <strong>${issue.location}</strong></p>
      <p style="margin-bottom:20px;">${issue.description}</p>
      <div style="
        background: linear-gradient(135deg, #EDFCF2, #CAF0F8);
        border-radius: 12px; padding: 16px; margin-bottom: 20px;
        border-left: 4px solid #52B788;">
        <p style="font-weight:700; margin-bottom:4px;">⚔️ ${issue.quest}</p>
        <p style="color:#607A72; font-size:0.875rem; margin:0;">
          รางวัล: +${issue.xp} XP | +${issue.coins} 🪙
        </p>
      </div>
      <div style="display:flex; gap:12px;">
        <button onclick="acceptQuest(${issue.id})" class="btn btn-primary" style="flex:1">
          ⚔️ รับภารกิจ
        </button>
        <button onclick="this.closest('.issue-modal').remove()" class="btn btn-secondary" style="flex:1">
          ปิด
        </button>
      </div>
    </div>
  `;

    modal.addEventListener('click', (e) => {
        if (e.target === modal) modal.remove();
    });

    document.body.appendChild(modal);
}

function acceptQuest(issueId) {
    const issue = environmentalIssues.find(i => i.id === issueId);
    if (!issue) return;

    // Save quest
    const quests = JSON.parse(localStorage.getItem('ecoQuests') || '{}');
    quests[`env_${issueId}`] = {
        id: `env_${issueId}`,
        title: issue.quest,
        description: issue.description,
        xp: issue.xp,
        coins: issue.coins,
        status: 'active',
        acceptedAt: new Date().toISOString()
    };
    localStorage.setItem('ecoQuests', JSON.stringify(quests));

    document.querySelector('.issue-modal')?.remove();

    if (typeof showToast === 'function') {
        showToast(`⚔️ รับภารกิจ "${issue.quest}" แล้ว!`, 'success');
    }
}

function setupSidebar() {
    const toggle = document.getElementById('sidebarToggle');
    const sidebar = document.getElementById('mapSidebar');

    if (toggle && sidebar) {
        toggle.addEventListener('click', () => {
            sidebar.classList.toggle('collapsed');
            toggle.textContent = sidebar.classList.contains('collapsed') ? '◀' : '▶';
        });
    }
}
