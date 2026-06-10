const { formatDate, daysUntil, isOverdue } = require('../../utils/format');
Component({
  properties: { decision: { type: Object, value: {} } },
  data: { formattedReviewDate: '', overdueDays: null, daysLeft: null },
  observers: {
    'decision': function(d) {
      if (!d || !d.id) return;
      const days = daysUntil(d.review_date);
      this.setData({ formattedReviewDate: formatDate(d.review_date), overdueDays: days !== null && days < 0 ? Math.abs(days) : null, daysLeft: days !== null && days >= 0 ? days : null });
    }
  },
  methods: { onTap() { this.triggerEvent('tap', { id: this.data.decision.id }); } }
});
