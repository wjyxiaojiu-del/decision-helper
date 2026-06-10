const api = require('../../utils/request');
Page({
  data: { stats: { avgQualityScore: 0, assumptionOverturnRate: 0, dissentAdoptedRate: 0, overdueCount: 0, totalDecisions: 0 }, tips: [] },
  onLoad() {},
  onShow() { this.loadData(); },
  async loadData() {
    try {
      const res = await api.get('/api/analytics/overview');
      const stats = res.data;
      this.setData({ stats, tips: this.generateTips(stats) });
    } catch (e) { wx.showToast({ title: '加载失败', icon: 'none' }); }
  },
  generateTips(stats) {
    const tips = [];
    if (stats.totalDecisions === 0) { tips.push({ type: 'info', title: '开始使用', description: '创建你的第一个决策，开始团队决策质量追踪之旅。' }); return tips; }
    if (stats.avgQualityScore < 60 && stats.avgQualityScore > 0) tips.push({ type: 'warning', title: '决策质量偏低', description: '当前平均质量分较低，建议在创建决策时补充备选方案、分析和前提假设。' });
    if (stats.assumptionOverturnRate > 50) tips.push({ type: 'danger', title: '假设推翻率过高', description: '超过半数的假设被推翻，建议在决策前更充分地验证核心假设。' });
    if (stats.overdueCount > 3) tips.push({ type: 'warning', title: '逾期决策较多', description: `有 ${stats.overdueCount} 个决策逾期未复盘，请及时安排复盘。` });
    if (stats.dissentAdoptedRate < 20 && stats.dissentAdoptedRate > 0) tips.push({ type: 'info', title: '异议采纳率较低', description: '建议鼓励团队成员在决策中表达不同意见，有助于提高决策质量。' });
    if (tips.length === 0) tips.push({ type: 'success', title: '表现良好', description: '目前没有逾期的复盘任务，团队决策状态健康，保持这个节奏。' });
    return tips;
  }
});
