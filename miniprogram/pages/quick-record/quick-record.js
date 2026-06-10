const api = require('../../utils/request');

Page({
  data: {
    title: '',
    description: '',
    owner: ''
  },
  onInput(e) {
    const field = e.currentTarget.dataset.field;
    this.setData({ [field]: e.detail.value });
  },
  async onRecord() {
    if (!this.data.title.trim()) {
      wx.showToast({ title: '请输入标题', icon: 'none' });
      return;
    }
    try {
      await api.post('/api/decisions', {
        title: this.data.title,
        description: this.data.description,
        owner: this.data.owner,
        severity: '一般',
        status: '已确立'
      });
      wx.showToast({ title: '已记录', icon: 'success' });
      setTimeout(() => wx.navigateBack(), 500);
    } catch (e) {
      wx.showToast({ title: e.message || '记录失败', icon: 'none' });
    }
  }
});
