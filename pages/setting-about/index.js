// pages/setting-about/index.js
Page({

  /**
   * 页面的初始数据
   */
  data: {
    version: '0.0.1'
  },

  checkUpdate() {
    if (!getApp().checkVersion()) {
      wx.showToast({
        title: '已是最新版',
        icon: 'none'
      })
    }
  },

  /**
   * 生命周期函数--监听页面加载
   */
  onLoad() {
    if (wx.getAccountInfoSync().miniProgram.version) {
      this.setData({
        version: wx.getAccountInfoSync().miniProgram.version
      })
    }
  },
})