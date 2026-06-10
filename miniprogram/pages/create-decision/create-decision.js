const api = require('../../utils/request');
Page({
  data: { form: { title: '', description: '', severity: '一般', assumptions: [], alternatives: [], analysis: '', owner: '', review_date: '' } },
  onInput(e) { const f = e.currentTarget.dataset.field; this.setData({ [`form.${f}`]: e.detail.value }); },
  onSeverityChange(e) { this.setData({ 'form.severity': e.currentTarget.dataset.value }); },
  onAssumptionsChange(e) { this.setData({ 'form.assumptions': e.detail.items }); },
  onAlternativesChange(e) { this.setData({ 'form.alternatives': e.detail.items }); },
  onDateChange(e) { this.setData({ 'form.review_date': e.detail.value }); },
  async onSave(status) {
    if (!this.data.form.title.trim()) { wx.showToast({ title: '请输入标题', icon: 'none' }); return; }
    try { await api.post('/api/decisions', { ...this.data.form, status }); wx.showToast({ title: status === '已确立' ? '已确立' : '已保存', icon: 'success' }); setTimeout(() => wx.navigateBack(), 500); }
    catch (e) { wx.showToast({ title: e.message || '保存失败', icon: 'none' }); }
  },
  onSaveDraft() { this.onSave('草稿'); },
  onEstablish() { this.onSave('已确立'); }
});
