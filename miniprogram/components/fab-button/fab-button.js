Component({
  data: { expanded: false },
  methods: {
    toggle() { this.setData({ expanded: !this.data.expanded }); },
    onAction(e) { const page = e.currentTarget.dataset.page; this.setData({ expanded: false }); wx.navigateTo({ url: page }); },
    onOverlay() { this.setData({ expanded: false }); }
  }
});
