Page({
  data: { serverUrl: '', version: '1.0.0' },
  onLoad() { this.setData({ serverUrl: wx.getStorageSync('serverUrl') || 'http://localhost:3000' }); },
  onInput(e) { this.setData({ serverUrl: e.detail.value }); },
  onSave() { wx.setStorageSync('serverUrl', this.data.serverUrl); getApp().globalData.serverUrl = this.data.serverUrl; wx.showToast({ title: '已保存', icon: 'success' }); },
  onClearCache() { wx.clearStorageSync(); wx.showToast({ title: '已清除', icon: 'success' }); this.setData({ serverUrl: 'http://localhost:3000' }); }
});
