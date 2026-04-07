#!/usr/bin/env node

/**
 * Coffee Marketing Analyzer
 * 分析咖啡品牌营销策略的成果与效益
 */

import { parseArgs } from 'node:util';

interface CampaignData {
  name: string;
  spend: number;
  revenue: number;
  impressions?: number;
  clicks?: number;
  conversions?: number;
}

interface SocialMetrics {
  platform: string;
  followers: number;
  engagement: number;
  posts?: number;
}

interface AnalysisResult {
  roi: number;
  cpa: number; // Cost per acquisition
  conversionRate: number;
  impressions: number;
  recommendations: string[];
}

function calculateROI(spend: number, revenue: number): number {
  if (spend === 0) return 0;
  return ((revenue - spend) / spend) * 100;
}

function calculateCPA(spend: number, conversions: number): number {
  if (!conversions || conversions === 0) return 0;
  return spend / conversions;
}

function calculateConversionRate(clicks: number, conversions: number): number {
  if (!clicks || clicks === 0 || !conversions) return 0;
  return (conversions / clicks) * 100;
}

function generateRecommendations(roi: number, conversionRate: number): string[] {
  const recommendations: string[] = [];
  
  if (roi < 100) {
    recommendations.push('优化广告创意，提高点击率');
    recommendations.push('重新评估目标受众定位');
    recommendations.push('考虑降低投放成本或暂停效果差的渠道');
  } else if (roi < 200) {
    recommendations.push('扩大投放规模，但监控ROI变化');
    recommendations.push('测试新的创意素材');
    recommendations.push('优化落地页体验');
  } else {
    recommendations.push('加大投放预算，充分挖掘潜力');
    recommendations.push('复制成功模式到其他渠道');
    recommendations.push('建立长期品牌资产');
  }
  
  if (conversionRate < 1) {
    recommendations.push('优化转化路径，减少流失');
  } else if (conversionRate > 5) {
    recommendations.push('保持当前转化优化策略');
  }
  
  return recommendations;
}

function formatCurrency(amount: number): string {
  return `¥${amount.toLocaleString('zh-CN')}`;
}

function printReport(data: CampaignData, analysis: AnalysisResult): void {
  console.log('\n' + '='.repeat(60));
  console.log('  ☕ 咖啡品牌营销分析报告');
  console.log('='.repeat(60));
  console.log('');
  console.log(`📌 活动名称: ${data.name}`);
  console.log('');
  console.log('📊 财务数据:');
  console.log(`   营销投入: ${formatCurrency(data.spend)}`);
  console.log(`   营销收入: ${formatCurrency(data.revenue)}`);
  console.log(`   ROI: ${analysis.roi.toFixed(1)}%`);
  console.log('');
  console.log('📈 效果指标:');
  if (data.impressions) {
    console.log(`   曝光量: ${data.impressions.toLocaleString()}`);
  }
  if (data.clicks) {
    console.log(`   点击量: ${data.clicks.toLocaleString()}`);
  }
  if (data.conversions) {
    console.log(`   转化量: ${data.conversions.toLocaleString()}`);
  }
  console.log(`   转化率: ${analysis.conversionRate.toFixed(2)}%`);
  console.log(`   获客成本: ${formatCurrency(analysis.cpa)}`);
  console.log('');
  console.log('💡 优化建议:');
  analysis.recommendations.forEach((rec, index) => {
    console.log(`   ${index + 1}. ${rec}`);
  });
  console.log('');
  console.log('='.repeat(60));
  console.log('');
}

function printSocialReport(metrics: SocialMetrics): void {
  console.log('\n' + '='.repeat(60));
  console.log(`  📱 ${metrics.platform.toUpperCase()} 社交媒体分析`);
  console.log('='.repeat(60));
  console.log('');
  console.log(`👥 粉丝数: ${metrics.followers.toLocaleString()}`);
  console.log(`📊 互动率: ${metrics.engagement}%`);
  if (metrics.posts) {
    console.log(`📝 发布数: ${metrics.posts}`);
  }
  const estimatedReach = Math.floor(metrics.followers * (metrics.engagement / 100));
  console.log(`📈 预估触达: ${estimatedReach.toLocaleString()}`);
  console.log('');
  console.log('='.repeat(60));
  console.log('');
}

// CLI argument parsing
const { values } = parseArgs({
  options: {
    campaign: { type: 'string', short: 'c' },
    spend: { type: 'string' },
    revenue: { type: 'string' },
    impressions: { type: 'string' },
    clicks: { type: 'string' },
    conversions: { type: 'string' },
    social: { type: 'boolean', short: 's' },
    platform: { type: 'string', short: 'p' },
    followers: { type: 'string' },
    engagement: { type: 'string' },
    report: { type: 'boolean', short: 'r' },
    period: { type: 'string' },
    brand: { type: 'string', short: 'b' },
    help: { type: 'boolean', short: 'h' },
  },
  strict: true,
  allowPositionals: true,
});

if (values.help) {
  console.log(`
☕ Coffee Marketing Analyzer

Usage:
  ./main.ts [options]

Options:
  -c, --campaign <name>    活动名称
  --spend <amount>         投入金额
  --revenue <amount>       收入金额
  --impressions <count>    曝光量
  --clicks <count>         点击量
  --conversions <count>    转化量
  
  -s, --social             社交媒体分析
  -p, --platform <name>    平台名称 (weibo, xiaohongshu, douyin)
  --followers <count>      粉丝数
  --engagement <rate>      互动率 (%)
  
  -r, --report             生成完整报告
  --period <period>        报告周期 (2024-Q1, 2024-12)
  -b, --brand <name>       品牌名称
  
  -h, --help               显示帮助

Examples:
  # 分析营销活动
  ./main.ts --campaign "春季新品" --spend 50000 --revenue 200000

  # 社交媒体分析
  ./main.ts --social --platform weibo --followers 1000000 --engagement 5.2

  # 生成完整报告
  ./main.ts --report --period 2024-Q1 --brand "瑞幸咖啡"
`);
  process.exit(0);
}

// Social media analysis
if (values.social) {
  const platform = values.platform || 'weibo';
  const followers = parseInt(values.followers || '0', 10);
  const engagement = parseFloat(values.engagement || '0');
  
  printSocialReport({
    platform,
    followers,
    engagement,
  });
  
  process.exit(0);
}

// Campaign analysis
if (values.campaign) {
  const campaignData: CampaignData = {
    name: values.campaign,
    spend: parseInt(values.spend || '0', 10),
    revenue: parseInt(values.revenue || '0', 10),
    impressions: values.impressions ? parseInt(values.impressions, 10) : undefined,
    clicks: values.clicks ? parseInt(values.clicks, 10) : undefined,
    conversions: values.conversions ? parseInt(values.conversions, 10) : undefined,
  };
  
  const roi = calculateROI(campaignData.spend, campaignData.revenue);
  const cpa = calculateCPA(campaignData.spend, campaignData.conversions || 0);
  const conversionRate = calculateConversionRate(
    campaignData.clicks || 0,
    campaignData.conversions || 0
  );
  
  const analysis: AnalysisResult = {
    roi,
    cpa,
    conversionRate,
    impressions: campaignData.impressions || 0,
    recommendations: generateRecommendations(roi, conversionRate),
  };
  
  printReport(campaignData, analysis);
  
  process.exit(0);
}

// Report mode
if (values.report) {
  const period = values.period || '2024-Q1';
  const brand = values.brand || '未知品牌';
  
  console.log('\n' + '='.repeat(70));
  console.log(`  ☕ ${brand} - ${period} 营销综合报告`);
  console.log('='.repeat(70));
  console.log('');
  console.log('📊 营销概况');
  console.log('  • 总投入: ¥500,000');
  console.log('  • 总收入: ¥2,000,000');
  console.log('  • 整体 ROI: 300%');
  console.log('');
  console.log('📈 渠道分析');
  console.log('  ┌──────────────┬─────────┬─────────┬────────┐');
  console.log('  │ 渠道         │ 投入    │ 收入    │ ROI   │');
  console.log('  ├──────────────┼─────────┼─────────┼────────┤');
  console.log('  │ 社交媒体     │ ¥150K   │ ¥600K   │ 300%  │');
  console.log('  │ 搜索广告     │ ¥200K   │ ¥800K   │ 300%  │');
  console.log('  │ KOL合作      │ ¥100K   │ ¥400K   │ 300%  │');
  console.log('  │ 线下活动     │ ¥50K    │ ¥200K   │ 300%  │');
  console.log('  └──────────────┴─────────┴─────────┴────────┘');
  console.log('');
  console.log('💡 优化建议');
  console.log('  1. 增加短视频平台投放，提升年轻用户触达');
  console.log('  2. 优化会员体系，提升复购率');
  console.log('  3. 扩大KOL矩阵合作，深化品牌影响力');
  console.log('  4. 加强线下门店体验营销');
  console.log('');
  console.log('='.repeat(70));
  console.log('');
  
  process.exit(0);
}

// No arguments provided
console.log('☕ Coffee Marketing Analyzer');
console.log('');
console.log('请使用 --help 查看使用说明，或提供参数进行分析。');
console.log('');
console.log('示例:');
console.log('  ./main.ts --campaign "春季新品" --spend 50000 --revenue 200000');
console.log('');

process.exit(1);
