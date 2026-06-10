const api = require('../../utils/request');
Page({
  data: { step: 1, title: '', description: '', analysis: null, severity: '一般', owner: '', review_date: '', analyzing: false },
  onInput(e) { const f = e.currentTarget.dataset.field; this.setData({ [f]: e.detail.value }); },
  async onStartAnalysis() {
    if (!this.data.title.trim()) { wx.showToast({ title: '请输入标题', icon: 'none' }); return; }
    this.setData({ step: 2, analyzing: true });
    try { const res = await api.post('/api/ai/analyze', { title: this.data.title, description: this.data.description }); this.setData({ step: 3, analysis: res.data, analyzing: false }); }
    catch (e) { this.setData({ step: 1, analyzing: false }); wx.showToast({ title: e.message || '分析失败', icon: 'none' }); }
  },
  onSeverityChange(e) { this.setData({ severity: e.currentTarget.dataset.value }); },
  onDateChange(e) { this.setData({ review_date: e.detail.value }); },
  async onConfirm() {
    try {
      const { title, description, analysis, severity, owner, review_date } = this.data;
      const assumptions = (analysis.assumptions_analysis || []).map(a => a.assumption);
      const alternatives = (analysis.alternatives_comparison || []).map(a => a.option);
      await api.post('/api/decisions', { title, description, severity, owner, review_date, status: '已确立', assumptions, alternatives, ai_analysis: analysis, quality_score: analysis.quality_score || 0 });
      wx.showToast({ title: '创建成功', icon: 'success' }); setTimeout(() => wx.navigateBack(), 500);
    } catch (e) { wx.showToast({ title: e.message || '创建失败', icon: 'none' }); }
  },
  onRetry() { this.setData({ step: 1, analysis: null }); }
});
