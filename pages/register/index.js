// pages/register/index.js
Page({

  /**
   * 页面的初始数据
   */
  data: {
    isRegisterAction: false,
    selectUserType: '2',
  },

  handleNextFunction(e) {
    this.setData({
      selectUserType: e.detail,
      isRegisterAction: true
    })
  },

  /**
   * 生命周期函数--监听页面加载
   */
  onLoad(options) {

  },

})
