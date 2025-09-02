// pages/home/index.js
import { userInfoStore, USER_INFO } from "/store/index";

Page({

  /**
   * 页面的初始数据
   */
  data: {
    barHeight: 0,
    userType: '',
    userInfo: {},
    pictureList: [],
    applicationList: [],
    infomationList: [],
  },

  InitPageRender() {
    userInfoStore.onState(USER_INFO, userInfo => {
      this.setData({
        userInfo
      })
    })
  },

  onShow() {
    this.InitPageRender();
  }

})
