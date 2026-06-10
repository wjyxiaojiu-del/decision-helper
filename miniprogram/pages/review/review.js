const api = require('../../utils/request');
const { isOverdue, isWithinDays } = require('../../utils/format');
Page({
  data: { total: 0, overdue: [], upcoming: [], pending: [] },
  onLoad() {},
  onShow() { this.loadData(); },
  onPullDownRefresh() { this.loadData(); },
  async loadData() {
    try {
      const res = await api.get('/api/decisions?status=已确立&limit=100');
      const all = res.data;
      const overdue = all.filter(d => d.review_date && isOverdue(d.review_date));
      const upcoming = all.filter(d => d.review_date && !isOverdue(d.review_date) && isWithinDays(d.review_date, 7));
      const pending = all.filter(d => d.review_date && !isOverdue(d.review_date) && !isWithinDays(d.review_date, 7));
      this.setData({ total: all.length, overdue, upcoming, pending });
    } catch (e) { wx.showToast({ title: '加载失败', icon: 'none' }); }
    wx.stopPullDownRefresh();
  },
  onReviewTap(e) { wx.navigateTo({ url: `/pages/do-review/do-review?id=${e.detail.id}` }); }
});
