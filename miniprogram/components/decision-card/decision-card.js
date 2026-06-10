const { formatDate, daysUntil, isOverdue } = require('../../utils/format');
const { SEVERITY_COLORS, STATUS_COLORS } = require('../../utils/constants');
Component({
  properties: { decision: { type: Object, value: {} } },
  data: { formattedDate: '', formattedReviewDate: '', overdueDays: null, sevColors: {}, statusColor: '' },
  observers: {
    'decision': function(d) {
      if (!d || !d.id) return;
      this.setData({
        formattedDate: formatDate(d.created_at),
        formattedReviewDate: formatDate(d.review_date),
        overdueDays: d.review_date && isOverdue(d.review_date) ? Math.abs(daysUntil(d.review_date)) : null,
        sevColors: SEVERITY_COLORS[d.severity] || SEVERITY_COLORS['一般'],
        statusColor: STATUS_COLORS[d.status] || '#8A8D91'
      });
    }
  },
  methods: { onTap() { this.triggerEvent('tap', { id: this.data.decision.id }); } }
});
