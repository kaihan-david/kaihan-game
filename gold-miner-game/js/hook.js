/**
 * 黄金矿工游戏 - 钩子类
 * Gold Miner Game - Hook Class
 */

class Hook {
    constructor(x, y) {
        this.x = x;
        this.y = y;
        this.originX = x;
        this.originY = y;
        this.angle = -Math.PI / 2; // 初始角度（向上）
        this.minAngle = -Math.PI * 0.8; // 最小角度（向左）
        this.maxAngle = -Math.PI * 0.2; // 最大角度（向右）
        this.swingSpeed = 0.02; // 摆动速度
        this.swingDirection = 1; // 摆动方向
        
        // 钩子状态
        this.state = 'swinging'; // swinging, shooting, retracting, returning
        this.length = 0;
        this.maxLength = 450; // 最大长度
        this.shootSpeed = 8; // 发射速度
        this.retractSpeed = 5; // 回收速度（空钩）
        this.retractSpeedWithItem = 2; // 回收速度（有物品）
        
        // 抓取的物品
        this.caughtItem = null;
        
        // 钩子尺寸
        this.radius = 8;
        this.hookLength = 20;
    }

    update() {
        switch (this.state) {
            case 'swinging':
                this.updateSwing();
                break;
            case 'shooting':
                this.updateShooting();
                break;
            case 'retracting':
                this.updateRetracting();
                break;
            case 'returning':
                this.updateReturning();
                break;
        }
    }

    updateSwing() {
        // 正弦波摆动
        this.angle += this.swingSpeed * this.swingDirection;
        
        if (this.angle >= this.maxAngle) {
            this.angle = this.maxAngle;
            this.swingDirection = -1;
        } else if (this.angle <= this.minAngle) {
            this.angle = this.minAngle;
            this.swingDirection = 1;
        }
    }

    updateShooting() {
        this.length += this.shootSpeed;
        
        // 检查是否到达最大长度
        if (this.length >= this.maxLength) {
            this.length = this.maxLength;
            this.state = 'retracting';
        }
        
        // 检查边界
        const endX = this.originX + Math.cos(this.angle) * this.length;
        const endY = this.originY + Math.sin(this.angle) * this.length;
        
        if (endX < 0 || endX > 800 || endY < 0 || endY > 600) {
            this.state = 'retracting';
        }
    }

    updateRetracting() {
        const speed = this.caughtItem ? this.retractSpeedWithItem : this.retractSpeed;
        this.length -= speed;
        
        if (this.length <= 0) {
            this.length = 0;
            this.state = 'returning';
            
            // 如果抓到了物品，收集分数
            if (this.caughtItem) {
                this.onItemCollected(this.caughtItem);
                this.caughtItem = null;
            }
        }
    }

    updateReturning() {
        this.state = 'swinging';
        this.angle = -Math.PI / 2;
    }

    shoot() {
        if (this.state === 'swinging') {
            this.state = 'shooting';
            this.length = 0;
        }
    }

    catchItem(item) {
        this.caughtItem = item;
        item.caught = true;
    }

    onItemCollected(item) {
        // 回调函数，由 Game 类设置
        if (this.onCollectCallback) {
            this.onCollectCallback(item);
        }
    }

    getEndPosition() {
        return {
            x: this.originX + Math.cos(this.angle) * this.length,
            y: this.originY + Math.sin(this.angle) * this.length
        };
    }

    draw(ctx) {
        const endPos = this.getEndPosition();
        
        ctx.save();
        
        // 绘制绳子（线条）
        ctx.beginPath();
        ctx.moveTo(this.originX, this.originY);
        ctx.lineTo(endPos.x, endPos.y);
        ctx.strokeStyle = '#8B4513';
        ctx.lineWidth = 3;
        ctx.stroke();
        
        // 绘制钩子
        ctx.translate(endPos.x, endPos.y);
        ctx.rotate(this.angle + Math.PI / 2);
        
        // 钩子形状
        ctx.beginPath();
        ctx.moveTo(0, 0);
        ctx.lineTo(0, 15);
        ctx.arc(-5, 15, 5, 0, Math.PI, false);
        ctx.lineTo(-10, 0);
        
        // 填充钩子
        ctx.fillStyle = '#C0C0C0';
        ctx.fill();
        ctx.strokeStyle = '#808080';
        ctx.lineWidth = 2;
        ctx.stroke();
        
        // 钩子高光
        ctx.beginPath();
        ctx.moveTo(-2, 2);
        ctx.lineTo(-2, 12);
        ctx.strokeStyle = 'rgba(255, 255, 255, 0.5)';
        ctx.lineWidth = 2;
        ctx.stroke();
        
        ctx.restore();
        
        // 如果抓到了物品，绘制物品
        if (this.caughtItem) {
            this.caughtItem.x = endPos.x;
            this.caughtItem.y = endPos.y + 20;
            this.caughtItem.draw(ctx);
        }
    }
}

// 导出类
if (typeof module !== 'undefined' && module.exports) {
    module.exports = Hook;
}
