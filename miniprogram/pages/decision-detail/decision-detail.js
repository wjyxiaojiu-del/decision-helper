const api = require('../../utils/request');
const { formatDate } = require('../../utils/format');
const { SEVERITY_COLORS, STATUS_COLORS } = require('../../utils/constants');

Page({
  data: {
    decision: null,
    dissents: [],
    formattedDate: '',
    formattedReviewDate: '',
    sevColors: {},
    statusColor: ''
  },
  async onLoad(options) {
    await this.loadDecision(options.id);
  },
  async loadDecision(id) {
    try {
      const res = await api.get(`/api/decisions/${id}`);
      const d = res.data;
      this.setData({
        decision: d,
        formattedDate: formatDate(d.created_at),
        formattedReviewDate: formatDate(d.review_date),
        sevColors: SEVERITY_COLORS[d.severity] || {},
        statusColor: STATUS_COLORS[d.status] || '#8A8D91'
      });
      const dissentRes = await api.get(`/api/dissents/${id}`);
      this.setData({ dissents: dissentRes.data });
    } catch (e) {
      wx.showToast({ title: '加载失败', icon: 'none' });
    }
  },
  async onEstablish() {
    try {
      await api.put(`/api/decisions/${this.data.decision.id}`, { status: '已确立' });
      wx.showToast({ title: '已确立', icon: 'success' });
      this.loadDecision(this.data.decision.id);
    } catch (e) {
      wx.showToast({ title: '操作失败', icon: 'none' });
    }
  },
  onStartReview() {
    wx.navigateTo({ url: `/pages/do-review/do-review?id=${this.data.decision.id}` });
  },
  async onArchive() {
    try {
      await api.put(`/api/decisions/${this.data.decision.id}`, { status: '已归档' });
      wx.showToast({ title: '已归档', icon: 'success' });
      this.loadDecision(this.data.decision.id);
    } catch (e) {
      wx.showToast({ title: '操作失败', icon: 'none' });
    }
  }
});
