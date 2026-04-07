# Coffee Marketing Analyzer - 咖啡品牌营销分析器

专门用于分析咖啡品牌营销策略的成果与效益，帮助品牌优化营销决策。

## 🎯 核心功能

### 1. 营销活动分析
- 计算 ROI（投资回报率）
- 分析 CPA（获客成本）
- 评估转化率
- 生成优化建议

### 2. 社交媒体分析
- 分析各平台粉丝增长
- 评估内容互动率
- 计算触达人数
- 对比竞品表现

### 3. 综合营销报告
- 多维度数据汇总
- 渠道效果对比
- 趋势分析
- 战略建议

## 🚀 使用方法

### 分析营销活动
```bash
./scripts/main.ts --campaign "春季新品推广" \
  --spend 50000 \
  --revenue 200000 \
  --impressions 1000000 \
  --clicks 50000 \
  --conversions 1250
```

### 社交媒体分析
```bash
./scripts/main.ts --social \
  --platform weibo \
  --followers 1000000 \
  --engagement 5.2
```

### 生成综合报告
```bash
./scripts/main.ts --report \
  --period 2024-Q1 \
  --brand "瑞幸咖啡"
```

## 📊 分析维度

### 财务指标
- **ROI**: 投资回报率 = (收入 - 投入) / 投入 × 100%
- **ROAS**: 广告支出回报率 = 收入 / 广告支出
- **CPA**: 单次获客成本 = 总支出 / 转化数

### 效果指标
- **曝光量**: 广告/内容的展示次数
- **点击率 (CTR)**: 点击次数 / 曝光次数 × 100%
- **转化率 (CVR)**: 转化次数 / 点击次数 × 100%

### 品牌指标
- **品牌知名度提升**: 品牌搜索量/提及量变化
- **社交互动率**: 点赞、评论、分享 / 粉丝数
- **NPS**: 净推荐值

## ☕ 咖啡行业特定分析

### 门店营销
- 单店营销成本 vs 营收
- 区域营销效果对比
- 新店开业营销ROI

### 产品营销
- 新品推广效果
- 季节限定产品营销
- 联名营销ROI

### 会员营销
- 会员获取成本
- 会员生命周期价值 (LTV)
- 会员复购率

## 🛠️ 扩展开发

### 添加新的分析维度
1. 在 `scripts/main.ts` 中添加新的参数解析
2. 实现对应的计算函数
3. 更新报告输出格式

### 集成数据源
- 支持读取 Excel/CSV 数据文件
- 连接主流广告平台 API
- 对接社交媒体数据

### 可视化输出
- 生成图表和图形
- 导出 PDF 报告
- 制作 PPT 演示

## 📚 参考资源

- [examples/](examples/) - 示例数据和案例
- [references/](references/) - 参考资料和公式
- [Coffee Marketing Best Practices](references/coffee-marketing-guide.md)

## 🤝 贡献

欢迎提交 Issue 和 PR！

## 📄 License

MIT License
