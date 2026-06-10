const app = getApp();
function request(method, path, data) {
  const baseUrl = app.globalData.serverUrl || wx.getStorageSync('serverUrl') || 'http://localhost:3456';
  return new Promise((resolve, reject) => {
    wx.request({
      url: `${baseUrl}${path}`,
      method,
      data,
      header: { 'Content-Type': 'application/json' },
      success: res => {
        if (res.statusCode >= 200 && res.statusCode < 300) resolve(res.data);
        else reject(res.data || { code: res.statusCode, message: '请求失败' });
      },
      fail: () => reject({ code: -1, message: '网络连接失败' })
    });
  });
}
module.exports = {
  get: (p, d) => request('GET', p, d),
  post: (p, d) => request('POST', p, d),
  put: (p, d) => request('PUT', p, d),
  del: (p) => request('DELETE', p)
};
