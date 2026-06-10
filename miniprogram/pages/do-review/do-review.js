const api = require('../../utils/request');

Page({
  data: {
    decisionId: null,
    decision: null,
    form: {
      result: '',
      quality_score: 50,
      lessons: '',
      next_steps: ''
    }
  },
  async onLoad(options) {
    this.setData({ decisionId: options.id });
    try {
      const res = await api.get(`/api/decisions/${options.id}`);
      this.setData({ decision: res.data });
    } catch (e) {
      wx.showToast({ title: '加载失败', icon: 'none' });
    }
  },
  onResultChange(e) {
    this.setData({ 'form.result': e.currentTarget.dataset.value });
  },
  onScoreChange(e) {
    this.setData({ 'form.quality_score': e.detail.value });
  },
  onInput(e) {
    const field = e.currentTarget.dataset.field;
    this.setData({ [`form.${field}`]: e.detail.value });
  },
  async onSubmit() {
    const { form, decisionId } = this.data;
    if (!form.result) {
      wx.showToast({ title: '请选择复盘结论', icon: 'none' });
      return;
    }
    try {
      await api.post('/api/reviews', {
        decision_id: decisionId,
        result: form.result,
        quality_score: form.quality_score,
        lessons: form.lessons,
        next_steps: form.next_steps
      });
      wx.showToast({ title: '复盘完成', icon: 'success' });
      setTimeout(() => {
        wx.navigateBack({ delta: 2 });
      }, 500);
    } catch (e) {
      wx.showToast({ title: e.message || '提交失败', icon: 'none' });
    }
  }
});
