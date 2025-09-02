// pages/login/index.js
import { userInfoStore } from "store/index";
import { getAccessToken,getPhoneNumber } from "api/user"

Page({

  /**
   * 页面的初始数据
   */
  data: {
    currentLogin: "pwd-login"
  },

  async getPhoneNumber(e) {
    wx.showLoading({
      title: '请稍后...',
    })
    getAccessToken().then(res => {
      getPhoneNumber(res.data.access_token, e.detail.code).then(ress => {
        console.log(res);
        console.log(ress);
      })
    })
    wx.hideLoading()
    console.log(e);
  },

  goRegister() {
    wx.navigateTo({
      url: '/pages/register/index',
    })
  },

  switchLoginType() {
    if (this.data.currentLogin === 'code-login') {
      this.setData({
        currentLogin: "pwd-login"
      })
    } else {
      this.setData({
        currentLogin: "code-login"
      })
    }
  },

  /**
   * 生命周期函数--监听页面显示
   */
  onShow() {
    userInfoStore.onState("token", (token) => {
      if (token) {
        wx.reLaunch({
          url: "/pages/home/index"
        });
      }
    })
  },
})
