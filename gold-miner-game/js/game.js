/**
 * 黄金矿工游戏 - 游戏主逻辑
 * Gold Miner Game - Main Game Logic
 */

class GoldMinerGame {
    constructor() {
        this.canvas = document.getElementById('gameCanvas');
        this.ctx = this.canvas.getContext('2d');
        
        // 游戏状态
        this.state = 'menu'; // menu, playing, paused, gameover, levelcomplete
        this.lastTime = 0;
        this.timeAccumulator = 0;
        
        // 游戏对象
        this.player = new Player();
        this.hook = new Hook(400, 100);
        this.items = [];
        this.itemGenerator = new ItemGenerator(800, 600);
        
        // 粒子效果
        this.particles = [];
        
        // UI元素
        this.ui = {
            scoreDisplay: document.getElementById('score'),
            levelDisplay: document.getElementById('level'),
            timeDisplay: document.getElementById('time'),
            startBtn: document.getElementById('startBtn'),
            pauseBtn: document.getElementById('pauseBtn')
        };
        
        // 事件绑定
        this.bindEvents();
        
        // 设置钩子收集回调
        this.hook.onCollectCallback = (item) => this.onItemCollected(item);
        
        // 开始渲染循环
        this.gameLoop = this.gameLoop.bind(this);
        requestAnimationFrame(this.gameLoop);
    }

    bindEvents() {
        // 键盘事件
        document.addEventListener('keydown', (e) => {
            if (this.state === 'playing') {
                if (e.code === 'Space') {
                    e.preventDefault();
                    this.hook.shoot();
                } else if (e.code === 'Escape') {
                    this.pause();
                }
            } else if (this.state === 'paused' && e.code === 'Escape') {
                this.resume();
            }
        });

        // 鼠标/触摸事件
        this.canvas.addEventListener('mousedown', (e) => {
            if (this.state === 'playing') {
                this.hook.shoot();
            }
        });

        this.canvas.addEventListener('touchstart', (e) => {
            if (this.state === 'playing') {
                e.preventDefault();
                this.hook.shoot();
            }
        });

        // 按钮事件
        this.ui.startBtn.addEventListener('click', () => {
            if (this.state === 'menu' || this.state === 'gameover') {
                this.start();
            }
        });

        this.ui.pauseBtn.addEventListener('click', () => {
            if (this.state === 'playing') {
                this.pause();
            } else if (this.state === 'paused') {
                this.resume();
            }
        });
    }

    start() {
        this.player.reset();
        this.hook = new Hook(400, 100);
        this.hook.onCollectCallback = (item) => this.onItemCollected(item);
        this.items = this.itemGenerator.generate(this.player.level);
        this.particles = [];
        this.state = 'playing';
        this.lastTime = performance.now();
        this.updateUI();

        // 更新按钮显示
        this.ui.startBtn.style.display = 'none';
        this.ui.pauseBtn.style.display = 'inline-block';
        this.ui.pauseBtn.textContent = '暂停';
    }

    pause() {
        this.state = 'paused';
        this.ui.pauseBtn.textContent = '继续';
    }

    resume() {
        this.state = 'playing';
        this.lastTime = performance.now();
        this.ui.pauseBtn.textContent = '暂停';
    }

    gameOver() {
        this.state = 'gameover';
        this.ui.startBtn.style.display = 'inline-block';
        this.ui.pauseBtn.style.display = 'none';
        this.ui.startBtn.textContent = '重新开始';
    }

    levelComplete() {
        this.state = 'levelcomplete';
        this.player.nextLevel();
        
        // 显示过关信息
        setTimeout(() => {
            this.items = this.itemGenerator.generate(this.player.level);
            this.hook = new Hook(400, 100);
            this.hook.onCollectCallback = (item) => this.onItemCollected(item);
            this.state = 'playing';
            this.lastTime = performance.now();
        }, 2000);
    }

    onItemCollected(item) {
        this.player.addScore(item);
        this.createParticles(item.x, item.y, item.color);
        this.updateUI();

        // 检查是否过关
        if (this.player.checkLevelComplete()) {
            this.levelComplete();
        }
    }

    createParticles(x, y, color) {
        for (let i = 0; i < 10; i++) {
            this.particles.push({
                x: x,
                y: y,
                vx: Utils.random(-3, 3),
                vy: Utils.random(-5, -2),
                life: 1.0,
                color: color,
                size: Utils.random(2, 6)
            });
        }
    }

    updateParticles() {
        for (let i = this.particles.length - 1; i >= 0; i--) {
            const p = this.particles[i];
            p.x += p.vx;
            p.y += p.vy;
            p.vy += 0.2; // 重力
            p.life -= 0.02;

            if (p.life <= 0) {
                this.particles.splice(i, 1);
            }
        }
    }

    update(deltaTime) {
        if (this.state !== 'playing') return;

        // 更新钩子
        this.hook.update();

        // 检查钩子与物品的碰撞
        if (this.hook.state === 'shooting') {
            const hookPos = this.hook.getEndPosition();
            
            for (const item of this.items) {
                if (!item.caught) {
                    const dist = Utils.distance(hookPos.x, hookPos.y, item.x, item.y);
                    if (dist < (this.hook.radius + item.radius)) {
                        this.hook.catchItem(item);
                        this.items = this.items.filter(i => i !== item);
                        break;
                    }
                }
            }
        }

        // 更新时间
        this.timeAccumulator += deltaTime;
        if (this.timeAccumulator >= 1000) {
            this.player.updateTime();
            this.timeAccumulator -= 1000;
            this.updateUI();

            // 检查时间是否用完
            if (this.player.time <= 0) {
                this.gameOver();
            }
        }

        // 更新粒子
        this.updateParticles();
    }

    draw() {
        // 清空画布
        this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);

        // 绘制背景渐变
        const gradient = this.ctx.createLinearGradient(0, 0, 0, this.canvas.height);
        gradient.addColorStop(0, '#87CEEB');
        gradient.addColorStop(0.3, '#E0F6FF');
        gradient.addColorStop(0.3, '#F4E4C1');
        gradient.addColorStop(1, '#8B4513');
        this.ctx.fillStyle = gradient;
        this.ctx.fillRect(0, 0, this.canvas.width, this.canvas.height);

        // 绘制矿工小屋
        this.drawMinerHut();

        // 绘制钩子
        this.hook.draw(this.ctx);

        // 绘制物品
        for (const item of this.items) {
            item.draw(this.ctx);
        }

        // 绘制粒子效果
        for (const p of this.particles) {
            this.ctx.save();
            this.ctx.globalAlpha = p.life;
            this.ctx.fillStyle = p.color;
            this.ctx.beginPath();
            this.ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
            this.ctx.fill();
            this.ctx.restore();
        }

        // 绘制游戏状态提示
        this.drawGameState();
    }

    drawMinerHut() {
        const hutX = 350;
        const hutY = 50;
        const hutWidth = 100;
        const hutHeight = 70;

        // 小屋主体
        this.ctx.fillStyle = '#8B4513';
        this.ctx.fillRect(hutX, hutY, hutWidth, hutHeight);

        // 屋顶
        this.ctx.beginPath();
        this.ctx.moveTo(hutX - 10, hutY);
        this.ctx.lineTo(hutX + hutWidth / 2, hutY - 40);
        this.ctx.lineTo(hutX + hutWidth + 10, hutY);
        this.ctx.closePath();
        this.ctx.fillStyle = '#654321';
        this.ctx.fill();

        // 门
        this.ctx.fillStyle = '#4A3728';
        this.ctx.fillRect(hutX + 35, hutY + 30, 30, 40);

        // 窗户
        this.ctx.fillStyle = '#87CEEB';
        this.ctx.fillRect(hutX + 10, hutY + 20, 20, 20);
        this.ctx.strokeStyle = '#4A3728';
        this.ctx.lineWidth = 2;
        this.ctx.strokeRect(hutX + 10, hutY + 20, 20, 20);

        // 矿工角色（站在旁边）
        this.drawMiner(hutX + hutWidth + 20, hutY + hutHeight);
    }

    drawMiner(x, y) {
        // 身体
        this.ctx.fillStyle = '#4169E1';
        this.ctx.fillRect(x, y - 40, 20, 30);

        // 头
        this.ctx.fillStyle = '#FFDAB9';
        this.ctx.beginPath();
        this.ctx.arc(x + 10, y - 50, 10, 0, Math.PI * 2);
        this.ctx.fill();

        // 帽子
        this.ctx.fillStyle = '#8B4513';
        this.ctx.fillRect(x - 5, y - 60, 30, 5);
        this.ctx.fillRect(x + 5, y - 70, 10, 15);

        // 腿
        this.ctx.fillStyle = '#2F4F4F';
        this.ctx.fillRect(x + 2, y - 10, 6, 10);
        this.ctx.fillRect(x + 12, y - 10, 6, 10);

        // 胳膊（拿着操纵杆）
        this.ctx.strokeStyle = '#FFDAB9';
        this.ctx.lineWidth = 4;
        this.ctx.beginPath();
        this.ctx.moveTo(x + 20, y - 30);
        this.ctx.lineTo(x + 35, y - 25);
        this.ctx.stroke();
    }

    drawGameState() {
        if (this.state === 'menu') {
            this.drawCenteredText('🎮 黄金矿工', 60, '#FFD700', 48);
            this.drawCenteredText('Gold Miner', 120, '#FFFFFF', 24);
            this.drawCenteredText('点击"开始游戏"按钮开始', 250, '#FFFFFF', 20);
            this.drawCenteredText('按空格键发射钩子', 300, '#CCCCCC', 16);
        } else if (this.state === 'paused') {
            this.drawOverlay();
            this.drawCenteredText('⏸️ 游戏暂停', 280, '#FFD700', 36);
            this.drawCenteredText('点击"继续"按钮继续游戏', 340, '#FFFFFF', 18);
        } else if (this.state === 'gameover') {
            this.drawOverlay();
            this.drawCenteredText('💔 游戏结束', 250, '#FF6B6B', 36);
            this.drawCenteredText(`最终分数: ${this.player.score}`, 310, '#FFD700', 24);
            this.drawCenteredText(`到达关卡: ${this.player.level}`, 350, '#FFFFFF', 20);
            this.drawCenteredText('点击"重新开始"按钮再试一次', 420, '#CCCCCC', 16);
        } else if (this.state === 'levelcomplete') {
            this.drawOverlay();
            this.drawCenteredText('🎉 关卡完成！', 250, '#FFD700', 36);
            this.drawCenteredText(`当前分数: ${this.player.score}`, 310, '#FFFFFF', 24);
            this.drawCenteredText(`第 ${this.player.level} 关`, 350, '#FFD700', 20);
            this.drawCenteredText('准备进入下一关...', 420, '#CCCCCC', 16);
        }
    }

    drawCenteredText(text, y, color, fontSize) {
        this.ctx.font = `bold ${fontSize}px Arial`;
        this.ctx.textAlign = 'center';
        this.ctx.textBaseline = 'middle';
        this.ctx.fillStyle = color;
        this.ctx.shadowColor = 'rgba(0, 0, 0, 0.5)';
        this.ctx.shadowBlur = 4;
        this.ctx.fillText(text, this.canvas.width / 2, y);
        this.ctx.shadowBlur = 0;
    }

    drawOverlay() {
        this.ctx.fillStyle = 'rgba(0, 0, 0, 0.7)';
        this.ctx.fillRect(0, 0, this.canvas.width, this.canvas.height);
    }

    gameLoop(timestamp) {
        // 计算时间差
        const deltaTime = timestamp - this.lastTime;
        this.lastTime = timestamp;

        // 更新游戏逻辑
        this.update(deltaTime);

        // 绘制画面
        this.draw();

        // 继续下一帧
        requestAnimationFrame((t) => this.gameLoop(t));
    }
}

// 创建游戏实例
let game;

// 页面加载完成后初始化游戏
window.onload = function() {
    game = new GoldMinerGame();
    window.game = game; // 用于调试
};

// 导出类
if (typeof module !== 'undefined' && module.exports) {
    module.exports = GoldMinerGame;
}
