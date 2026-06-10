Component({
  properties: {
    icon: { type: String, value: '' },
    title: { type: String, value: '' },
    description: { type: String, value: '' },
    type: { type: String, value: 'info' }
  },
  data: {
    colors: { info: '#173F8F', warning: '#B97A10', success: '#087F72', danger: '#A93A3A' },
    bgColors: { info: '#EEF3FF', warning: '#FFF7DE', success: '#EAF7F4', danger: '#FAEEEE' }
  }
});
