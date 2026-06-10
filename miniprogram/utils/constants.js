module.exports = {
  SEVERITY: { MAJOR: '重大', IMPORTANT: '重要', NORMAL: '一般' },
  STATUS: { DRAFT: '草稿', ESTABLISHED: '已确立', REVIEWED: '已复盘', ARCHIVED: '已归档' },
  REVIEW_RESULT: { OVERTURNED: '假设推翻', CONFIRMED: '假设成立', PARTIAL: '部分成立' },
  SEVERITY_COLORS: {
    '重大': { bg: '#FAEEEE', text: '#A93A3A' },
    '重要': { bg: '#FFF7DE', text: '#B97A10' },
    '一般': { bg: '#EEF3FF', text: '#173F8F' }
  },
  STATUS_COLORS: { '草稿': '#8A8D91', '已确立': '#173F8F', '已复盘': '#087F72', '已归档': '#8A8D91' }
};
