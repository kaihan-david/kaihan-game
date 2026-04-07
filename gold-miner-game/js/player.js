/**
 * 黄金矿工游戏 - 玩家类
 * Gold Miner Game - Player Class
 */

class Player {
    constructor() {
        this.score = 0;
        this.level = 1;
        this.targetScore = this.getTargetScore();
        this.time = 60; // 每关60秒
        this.items = []; // 收集的物品
    }

    getTargetScore() {
        // 每关目标分数递增
        const targets = {
            1: 500,
            2: 1000,
            3: 2000,
            4: 3500,
            5: 5000,
            6: 7000,
            7: 9000,
            8: 12000,
            9: 15000,
            10: 20000
        };
        
        return targets[this.level] || (20000 + (this.level - 10) * 5000);
    }

    addScore(item) {
        this.score += item.score;
        this.items.push({
            type: item.type,
            score: item.score,
            time: Date.now()
        });
    }

    updateTime() {
        if (this.time > 0) {
            this.time--;
        }
    }

    checkLevelComplete() {
        return this.score >= this.targetScore;
    }

    nextLevel() {
        if (this.checkLevelComplete()) {
            this.level++;
            this.targetScore = this.getTargetScore();
            this.time = 60;
            this.items = [];
            return true;
        }
        return false;
    }

    reset() {
        this.score = 0;
        this.level = 1;
        this.targetScore = this.getTargetScore();
        this.time = 60;
        this.items = [];
    }

    getStats() {
        return {
            score: this.score,
            level: this.level,
            targetScore: this.targetScore,
            time: this.time,
            progress: Math.min((this.score / this.targetScore) * 100, 100),
            items: this.items.length
        };
    }
}

// 导出类
if (typeof module !== 'undefined' && module.exports) {
    module.exports = Player;
}
