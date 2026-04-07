/**
 * 黄金矿工游戏 - 工具函数
 * Gold Miner Game - Utility Functions
 */

const Utils = {
    /**
     * 生成随机数
     * @param {number} min - 最小值
     * @param {number} max - 最大值
     * @returns {number} 随机数
     */
    random: function(min, max) {
        return Math.random() * (max - min) + min;
    },

    /**
     * 生成随机整数
     * @param {number} min - 最小值
     * @param {number} max - 最大值
     * @returns {number} 随机整数
     */
    randomInt: function(min, max) {
        return Math.floor(Math.random() * (max - min + 1)) + min;
    },

    /**
     * 角度转弧度
     * @param {number} degrees - 角度
     * @returns {number} 弧度
     */
    toRadians: function(degrees) {
        return degrees * (Math.PI / 180);
    },

    /**
     * 弧度转角度
     * @param {number} radians - 弧度
     * @returns {number} 角度
     */
    toDegrees: function(radians) {
        return radians * (180 / Math.PI);
    },

    /**
     * 计算两点之间的距离
     * @param {number} x1 - 点1的x坐标
     * @param {number} y1 - 点1的y坐标
     * @param {number} x2 - 点2的x坐标
     * @param {number} y2 - 点2的y坐标
     * @returns {number} 距离
     */
    distance: function(x1, y1, x2, y2) {
        return Math.sqrt(Math.pow(x2 - x1, 2) + Math.pow(y2 - y1, 2));
    },

    /**
     * 检测两个圆形是否碰撞
     * @param {Object} circle1 - 圆形1 {x, y, radius}
     * @param {Object} circle2 - 圆形2 {x, y, radius}
     * @returns {boolean} 是否碰撞
     */
    circleCollision: function(circle1, circle2) {
        const dist = this.distance(circle1.x, circle1.y, circle2.x, circle2.y);
        return dist < (circle1.radius + circle2.radius);
    },

    /**
     * 格式化分数显示
     * @param {number} score - 分数
     * @returns {string} 格式化后的字符串
     */
    formatScore: function(score) {
        return score.toLocaleString('zh-CN');
    },

    /**
     * 线性插值
     * @param {number} start - 起始值
     * @param {number} end - 结束值
     * @param {number} t - 插值系数 (0-1)
     * @returns {number} 插值结果
     */
    lerp: function(start, end, t) {
        return start + (end - start) * t;
    },

    /**
     * 限制数值在范围内
     * @param {number} value - 数值
     * @param {number} min - 最小值
     * @param {number} max - 最大值
     * @returns {number} 限制后的数值
     */
    clamp: function(value, min, max) {
        return Math.min(Math.max(value, min), max);
    }
};

// 导出工具函数
if (typeof module !== 'undefined' && module.exports) {
    module.exports = Utils;
}
