App({
  globalData: {
    serverUrl: ''
  },
  onLaunch() {
    this.globalData.serverUrl = wx.getStorageSync('serverUrl') || 'http://localhost:3000';
  }
});
