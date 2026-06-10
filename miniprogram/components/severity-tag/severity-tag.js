Component({
  properties: { level: { type: String, value: '一般' } },
  data: {
    colors: {
      '重大': { bg: '#FAEEEE', text: '#A93A3A' },
      '重要': { bg: '#FFF7DE', text: '#B97A10' },
      '一般': { bg: '#EEF3FF', text: '#173F8F' }
    }
  }
});
