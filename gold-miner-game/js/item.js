/**
 * 黄金矿工游戏 - 物品类
 * Gold Miner Game - Item Class
 */

class Item {
    constructor(type, x, y) {
        this.type = type;
        this.x = x;
        this.y = y;
        this.setProperties();
        this.radius = this.size / 2;
        this.caught = false;
        this.rotation = Utils.random(0, Math.PI * 2);
    }

    setProperties() {
        const properties = {
            stone: { score: 10, weight: 3, size: 40, color: '#8B4513', label: '🪨' },
            gold_small: { score: 50, weight: 2, size: 30, color: '#FFD700', label: '💰' },
            gold_medium: { score: 100, weight: 2.5, size: 45, color: '#FFD700', label: '💰' },
            gold_large: { score: 200, weight: 3, size: 60, color: '#FFD700', label: '💰' },
            diamond: { score: 500, weight: 1, size: 25, color: '#00CED1', label: '💎' },
            mystery: { score: Utils.randomInt(100, 800), weight: 2, size: 35, color: '#FF69B4', label: '🐖' }
        };

        const prop = properties[this.type] || properties.stone;
        this.score = prop.score;
        this.weight = prop.weight;
        this.size = prop.size;
        this.color = prop.color;
        this.label = prop.label;
    }

    draw(ctx) {
        ctx.save();
        ctx.translate(this.x, this.y);
        ctx.rotate(this.rotation);

        // 绘制物品背景
        ctx.beginPath();
        ctx.arc(0, 0, this.radius, 0, Math.PI * 2);
        ctx.fillStyle = this.color;
        ctx.fill();
        ctx.strokeStyle = 'rgba(0, 0, 0, 0.3)';
        ctx.lineWidth = 2;
        ctx.stroke();

        // 绘制高光效果
        ctx.beginPath();
        ctx.arc(-this.radius * 0.3, -this.radius * 0.3, this.radius * 0.3, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(255, 255, 255, 0.3)';
        ctx.fill();

        // 绘制标签
        ctx.rotate(-this.rotation);
        ctx.font = `${this.size * 0.6}px Arial`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(this.label, 0, 0);

        ctx.restore();
    }

    update() {
        if (this.caught) {
            this.rotation += 0.05;
        }
    }

    getBounds() {
        return {
            x: this.x,
            y: this.y,
            radius: this.radius
        };
    }
}

// 物品生成器
class ItemGenerator {
    constructor(canvasWidth, canvasHeight) {
        this.canvasWidth = canvasWidth;
        this.canvasHeight = canvasHeight;
        this.groundY = 120; // 钩子可以到达的起始Y坐标
        this.types = ['stone', 'gold_small', 'gold_medium', 'gold_large', 'diamond', 'mystery'];
        this.weights = [0.3, 0.25, 0.2, 0.1, 0.1, 0.05]; // 生成概率权重
    }

    generate(level) {
        const items = [];
        const itemCount = 10 + level * 2; // 每关物品数量随关卡增加

        for (let i = 0; i < itemCount; i++) {
            const type = this.getRandomType();
            const x = Utils.random(this.canvasWidth * 0.1, this.canvasWidth * 0.9);
            const y = Utils.random(this.groundY + 50, this.canvasHeight - 50);
            
            const item = new Item(type, x, y);
            
            // 确保物品不重叠
            if (!this.checkOverlap(items, item)) {
                items.push(item);
            } else {
                i--; // 重新生成
            }
        }

        return items;
    }

    getRandomType() {
        const random = Math.random();
        let sum = 0;
        
        for (let i = 0; i < this.types.length; i++) {
            sum += this.weights[i];
            if (random <= sum) {
                return this.types[i];
            }
        }
        
        return this.types[0];
    }

    checkOverlap(items, newItem) {
        for (const item of items) {
            const dist = Utils.distance(item.x, item.y, newItem.x, newItem.y);
            if (dist < (item.radius + newItem.radius + 10)) {
                return true;
            }
        }
        return false;
    }
}

// 导出类
if (typeof module !== 'undefined' && module.exports) {
    module.exports = { Item, ItemGenerator };
}
