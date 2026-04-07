# Coffee Marketing Analyzer

分析咖啡品牌营销策略的成果与效益，帮助咖啡品牌评估营销效果、优化策略。

## 功能

- 分析营销活动 ROI（投资回报率）
- 评估品牌知名度提升效果
- 分析社交媒体营销效果
- 评估促销活动效益
- 生成营销效果报告

## 使用方法

```bash
# 分析单个营销活动
./scripts/main.ts --campaign "春季新品推广" --spend 50000 --revenue 200000

# 生成完整营销报告
./scripts/main.ts --report --period 2024-Q1 --brand "瑞幸咖啡"

# 分析社交媒体数据
./scripts/main.ts --social --platform weibo --followers 1000000 --engagement 5.2
```

## 输出示例

```
咖啡品牌营销分析报告
========================

活动：春季新品推广
投入：¥50,000
收入：¥200,000
ROI：300%

品牌知名度提升：+15%
社交媒体曝光：500万次
转化率：2.5%

建议：
1. 增加短视频投放
2. 优化会员营销
3. 扩大KOL合作
```
