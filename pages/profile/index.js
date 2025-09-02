// pages/profile/index.js
import {
  userInfoStore
} from "/store/index"
import {
  logout
} from "../../api/user";

Page({

  /**
   * 页面的初始数据
   */
  data: {
    userInfo: {},
    avatar: '',
  },
  
  /**
   * to user info page
   */
  toInfoPage() {
    wx.navigateTo({
      url: '/pages/profile-children/info/index',
    })
  },

  /**
   * 页面初始化函数
   */
  init() {
    userInfoStore.onState("userInfo", userInfo => {
      this.setData({
        userInfo
      })
      if (!userInfo.avatarUrl) {
        userInfo.avatarUrl = "/images/avatarDefualt.png"
      }
    })
  },

  /**
   * 退出登录
   */
  logout() {
    wx.showModal({
      title: '提示',
      content: '是否确认退出登录？',
      success: async (res) => {
        if (!res.confirm) return false
        wx.showLoading({
          title: '正在退出...',
        })
        logout().then(() => {
          wx.hideLoading();
          wx.showToast({
            title: '退出成功！',
          })
          this.setData({
            isLogined: false
          });
          wx.clearStorageSync();
          setTimeout(() => {
            wx.navigateTo({
              url: '/pages/login/index',
            })
          }, 2000)
        }).catch(err => {
          wx.hideLoading();
          wx.showToast({
            title: err.msg,
          })
        })
      },
    });
  },

  settingTap() {
    wx.navigateTo({
      url: '/pages/setting/index',
    })
  },

  /**
   * 生命周期函数--监听页面显示
   */
  onShow() {
    this.init();
    if (typeof this.getTabBar === 'function' && this.getTabBar()) {
      this.getTabBar().reload(1);
    }
  },
  async onPullDownRefresh() {
    wx.showLoading({
      title: '数据获取中...',
    })
    await userInfoStore.dispatch("userInfoAction");
    wx.hideLoading();
    wx.stopPullDownRefresh();
  }
})