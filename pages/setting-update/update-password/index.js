// pages/setting-update/update-password/index.js
import graceChecker from "../../../common/utils/graceChecker";
import {
  changePasswords
} from "../../../api/user";
import formRule from "common/formRule.config.js"
import {
  userInfoStore,
  USER_INFO
} from "/store/index"
import { awaitWrapV1 } from "common/utils/ghc"

Page({

  /**
   * 页面的初始数据
   */
  data: {
    oldPassword: '',
    newPassword: '',
    newPassword2: '',
    userInfo: {}
  },
  async handlClick() {
    let regFromCheck = graceChecker.check(this.data, formRule.updatePasswordRule);
    if (!regFromCheck) {
      wx.showToast({
        title: graceChecker.error,
        icon: 'none',
      });
      return;
    }
    if (this.data.newPassword.trim() !== this.data.newPassword2.trim()) {
      wx.showToast({
        title: '两次输入密码不一致',
        icon: 'none',
      });
      return;
    }
    const data = {
      userId: this.data.userInfo.userId,
      oldPassword: this.data.oldPassword,
      newPassword: this.data.newPassword,
    };
    wx.showLoading({
      title: '请稍后...',
    })
    const [_, err] = await awaitWrapV1(changePasswords(data));
    wx.hideLoading();
    if (err) {
      wx.showToast({
        title: err.msg,
        icon: 'none',
      });
      return fase
    }
    wx.showToast({
      title: '密码修改成功！',
    })
    setTimeout(function() {
      wx.reLaunch({
        url: "/pages/setting/index"
      });
    }, 1500)
  },
  /**
   * 输入事件
   * @param {*} event 
   */
  handleInput(event) {
    const key = event.currentTarget.dataset.key
    this.setData({
      [key]: event.detail
    })
  },
  onShow() {
    userInfoStore.onState(USER_INFO, userInfo => {
      this.setData({
        userInfo: userInfo
      })
    })
  }
})