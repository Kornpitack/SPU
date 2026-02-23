/* ============================================
   FreshEcoCleanFuture — Gamification System
   XP, Levels, Coins, Badges, Achievements
   ============================================ */

const GamificationSystem = {
    /* ── Level Thresholds ── */
    getLevelXP(level) {
        return level * 100;
    },

    /* ── Badges ── */
    badges: [
        { id: 'first_login', name: '🌱 ผู้เริ่มต้น', desc: 'เข้าใช้งานครั้งแรก', xp: 10 },
        { id: 'first_log', name: '📝 นักบันทึก', desc: 'บันทึกไลฟ์สไตล์ครั้งแรก', xp: 20 },
        { id: 'first_scan', name: '📸 นักสแกน', desc: 'สแกนใบเสร็จครั้งแรก', xp: 25 },
        { id: 'week_streak', name: '🔥 สายไฟ 7 วัน', desc: 'บันทึกติดต่อกัน 7 วัน', xp: 100 },
        { id: 'carbon_saver_100', name: '🌍 ผู้พิทักษ์โลก', desc: 'ลดคาร์บอนรวม 100 kg', xp: 200 },
        { id: 'carbon_saver_500', name: '🦸 ฮีโร่สิ่งแวดล้อม', desc: 'ลดคาร์บอนรวม 500 kg', xp: 500 },
        { id: 'quest_master_10', name: '⚔️ นักผจญภัย', desc: 'ทำภารกิจสำเร็จ 10 ครั้ง', xp: 150 },
        { id: 'quest_master_50', name: '👑 ราชานักรบ', desc: 'ทำภารกิจสำเร็จ 50 ครั้ง', xp: 500 },
        { id: 'eco_diet', name: '🥗 สายกรีน', desc: 'เลือกอาหารคาร์บอนต่ำ 7 วันติด', xp: 100 },
        { id: 'walker', name: '🚶 นักเดิน', desc: 'เลือกเดินเท้าหรือจักรยาน 7 วันติด', xp: 100 },
        { id: 'level_5', name: '⭐ เลเวล 5', desc: 'ถึงเลเวล 5', xp: 50 },
        { id: 'level_10', name: '💎 เลเวล 10', desc: 'ถึงเลเวล 10', xp: 100 },
        { id: 'level_25', name: '🏆 เลเวล 25', desc: 'ถึงเลเวล 25', xp: 250 },
    ],

    /* ── Get User Data ── */
    getUserData() {
        return JSON.parse(localStorage.getItem('ecoUserData') || JSON.stringify({
            level: 1,
            xp: 0,
            coins: 0,
            totalCarbonSaved: 0,
            streak: 0,
            questsCompleted: 0,
            badges: ['first_login'],
            joinDate: new Date().toISOString()
        }));
    },

    saveUserData(data) {
        localStorage.setItem('ecoUserData', JSON.stringify(data));
    },

    /* ── Add XP ── */
    addXP(amount) {
        const data = this.getUserData();
        data.xp += amount;

        let leveled = false;
        while (data.xp >= this.getLevelXP(data.level)) {
            data.xp -= this.getLevelXP(data.level);
            data.level++;
            data.coins += 50;
            leveled = true;
        }

        this.saveUserData(data);
        this.checkLevelBadges(data);

        if (typeof updateHeaderStats === 'function') {
            updateHeaderStats();
        }

        return { leveled, newLevel: data.level, xp: data.xp };
    },

    /* ── Add Coins ── */
    addCoins(amount) {
        const data = this.getUserData();
        data.coins += amount;
        this.saveUserData(data);
        if (typeof updateHeaderStats === 'function') {
            updateHeaderStats();
        }
    },

    /* ── Badge System ── */
    unlockBadge(badgeId) {
        const data = this.getUserData();
        if (!data.badges) data.badges = [];
        if (data.badges.includes(badgeId)) return false;

        data.badges.push(badgeId);
        const badge = this.badges.find(b => b.id === badgeId);
        if (badge) {
            data.xp += badge.xp;
            // Check level up from badge XP
            while (data.xp >= this.getLevelXP(data.level)) {
                data.xp -= this.getLevelXP(data.level);
                data.level++;
                data.coins += 50;
            }
        }
        this.saveUserData(data);

        if (badge && typeof showToast === 'function') {
            showToast(`🏅 ปลดล็อคเหรียญ: ${badge.name}!`, 'xp', 4000);
        }

        return true;
    },

    checkLevelBadges(data) {
        if (data.level >= 5) this.unlockBadge('level_5');
        if (data.level >= 10) this.unlockBadge('level_10');
        if (data.level >= 25) this.unlockBadge('level_25');
    },

    /* ── Streak System ── */
    updateStreak() {
        const data = this.getUserData();
        const today = new Date().toISOString().split('T')[0];
        const lastLog = data.lastLogDate;

        if (lastLog === today) return data.streak;

        const yesterday = new Date();
        yesterday.setDate(yesterday.getDate() - 1);
        const yesterdayStr = yesterday.toISOString().split('T')[0];

        if (lastLog === yesterdayStr) {
            data.streak = (data.streak || 0) + 1;
        } else {
            data.streak = 1;
        }

        data.lastLogDate = today;
        this.saveUserData(data);

        if (data.streak >= 7) this.unlockBadge('week_streak');

        return data.streak;
    },

    /* ── Complete Quest ── */
    completeQuest(questId, xpReward, coinReward) {
        const data = this.getUserData();
        data.questsCompleted = (data.questsCompleted || 0) + 1;
        this.saveUserData(data);

        if (xpReward) this.addXP(xpReward);
        if (coinReward) this.addCoins(coinReward);

        if (data.questsCompleted >= 10) this.unlockBadge('quest_master_10');
        if (data.questsCompleted >= 50) this.unlockBadge('quest_master_50');

        return data.questsCompleted;
    },

    /* ── Get Statistics ── */
    getStats() {
        const data = this.getUserData();
        return {
            level: data.level || 1,
            xp: data.xp || 0,
            xpNeeded: this.getLevelXP(data.level || 1),
            coins: data.coins || 0,
            totalCarbonSaved: data.totalCarbonSaved || 0,
            streak: data.streak || 0,
            questsCompleted: data.questsCompleted || 0,
            badgeCount: (data.badges || []).length,
            totalBadges: this.badges.length,
            badges: (data.badges || []).map(id => this.badges.find(b => b.id === id)).filter(Boolean)
        };
    }
};
