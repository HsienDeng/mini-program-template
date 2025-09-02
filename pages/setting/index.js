// pages/setting/index.js
Page({

  /**
   * 页面的初始数据
   */
  data: {
    version: '0.0.1'
  },

  updatePhone() {
    wx.navigateTo({
      url: '/pages/setting-update/update-phone/index',
    })
  },
  updatePassword() {
    wx.navigateTo({
      url: '/pages/setting-update/update-password/index',
    })
  },
  prompt() {
    wx.navigateTo({
      url: '/pages/setting-about/index',
    })
  },

  /**
   * 生命周期函数--监听页面加载
   */
  onLoad() {},
})