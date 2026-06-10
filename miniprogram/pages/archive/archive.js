const api = require('../../utils/request');
Page({
  data: { decisions: [], currentFilter: '', filters: ['', '草稿', '已确立', '已复盘', '已归档'], filterLabels: ['全部', '草稿', '已确立', '已复盘', '已归档'], page: 1, hasMore: true, loading: false },
  onLoad() { this.loadDecisions(true); },
  onShow() { this.loadDecisions(true); },
  onPullDownRefresh() { this.loadDecisions(true); },
  onReachBottom() { if (this.data.hasMore && !this.data.loading) this.loadDecisions(false); },
  async loadDecisions(refresh) {
    if (this.data.loading) return;
    const page = refresh ? 1 : this.data.page;
    this.setData({ loading: true });
    try {
      const params = { page, limit: 20 };
      if (this.data.currentFilter) params.status = this.data.currentFilter;
      const qs = Object.entries(params).map(([k, v]) => `${k}=${v}`).join('&');
      const res = await api.get(`/api/decisions?${qs}`);
      const decisions = refresh ? res.data : [...this.data.decisions, ...res.data];
      this.setData({ decisions, page: page + 1, hasMore: res.data.length >= 20, loading: false });
    } catch (e) { this.setData({ loading: false }); wx.showToast({ title: '加载失败', icon: 'none' }); }
    wx.stopPullDownRefresh();
  },
  onFilterTap(e) { const idx = e.currentTarget.dataset.index; this.setData({ currentFilter: this.data.filters[idx] }); this.loadDecisions(true); },
  onCardTap(e) { wx.navigateTo({ url: `/pages/decision-detail/decision-detail?id=${e.detail.id}` }); }
});
