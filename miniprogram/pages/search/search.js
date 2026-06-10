const api = require('../../utils/request');
Page({
  data: { keyword: '', decisions: [], loading: false, searched: false },
  timer: null,
  onInput(e) {
    const keyword = e.detail.value;
    this.setData({ keyword });
    clearTimeout(this.timer);
    if (!keyword.trim()) { this.setData({ decisions: [], searched: false }); return; }
    this.timer = setTimeout(() => this.doSearch(keyword), 300);
  },
  async doSearch(keyword) {
    this.setData({ loading: true, searched: true });
    try { const res = await api.get(`/api/decisions?search=${encodeURIComponent(keyword)}&limit=50`); this.setData({ decisions: res.data, loading: false }); }
    catch (e) { this.setData({ loading: false }); wx.showToast({ title: '搜索失败', icon: 'none' }); }
  },
  onClear() { this.setData({ keyword: '', decisions: [], searched: false }); },
  onCardTap(e) { wx.navigateTo({ url: `/pages/decision-detail/decision-detail?id=${e.detail.id}` }); }
});
