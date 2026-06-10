Component({
  properties: {
    items: { type: Array, value: [] },
    placeholder: { type: String, value: '输入后点击添加' }
  },
  data: { inputValue: '' },
  methods: {
    onInput(e) { this.setData({ inputValue: e.detail.value }); },
    addItem() {
      const val = this.data.inputValue.trim();
      if (!val) return;
      const items = [...this.data.items, val];
      this.setData({ items, inputValue: '' });
      this.triggerEvent('change', { items });
    },
    removeItem(e) {
      const idx = e.currentTarget.dataset.index;
      const items = this.data.items.filter((_, i) => i !== idx);
      this.setData({ items });
      this.triggerEvent('change', { items });
    }
  }
});
