// pages/setting-update/update-phone/index.js
import {
  updatePhone
} from "../../../api/user";
import {
  awaitWrapV1
} from "common/utils/ghc"

Page({

  /**
   * 页面的初始数据
   */
  data: {

  },

  async bindNewPhone(event) {
    const {
      code,
      username
    } = event.detail
    wx.showLoading({
      title: '请稍后...',
    })
    const [_, err] = await awaitWrapV1(updatePhone({
      code: code,
      phone: username
    }))
    wx.hideLoading();
    if (err) {
      wx.showToast({
        title: err.msg,
        icon: 'none',
      });
      return false
    }
    // 发送成功
    wx.showToast({
      title: '修改成功',
      icon: 'success',
    });
    wx.navigateBack({
      delta: 1
    })
  }
})