// components/code-login/index.js
import graceChecker from "common/utils/graceChecker";
import formRule from "common/formRule.config";
import {
  awaitWrap
} from "common/utils/ghc"
import {
  userInfoStore
} from "/store/index"
import * as UserApi from "api/user";

Component({
  /**
   * 组件的属性列表
   */
  properties: {
    isUpdatePhone: {
      type: Boolean,
      value: false
    },
    loginButtonText: {
      type: String,
      value: "登录"
    }
  },

  /**
   * 组件的初始数据
   */
  data: {
    username: '',
    code: '',
    timer: 60,
    disabled: false,
    codeMs: '获取验证码'
  },

  /**
   * 组件的方法列表
   */
  methods: {
    // 登录前的前置操作
    handleSubmitLoginFront() {
      const loginFromCheck = graceChecker.check(this.data, formRule.loginByCodeRule);
      if (!loginFromCheck) {
        wx.showToast({
          title: graceChecker.error,
          icon: 'none',
        });
        return true;
      }
      return false;
    },
    // 登录
    async handleLoginClick() {
      // 验证是否输入
      if (this.handleSubmitLoginFront()) {
        return false
      }
      if (this.data.isUpdatePhone) {
        this.triggerEvent("login", {
          username: this.data.username,
          code: this.data.code,
        })
        return false
      }
      wx.showToast({
        title: '正在登录...',
        icon: 'loading',
        duration: 0
      })
      userInfoStore.dispatch("loginAction", {
        username: this.data.username,
        code: this.data.code,
      }).catch(err => {
        console.log(err)
      })
    },
    // 获取验证码的前置操作
    getCodeClickFront() {
      const phoneCheck = graceChecker.check(this.data, formRule.sendCodeRule);
      if (!phoneCheck) {
        wx.showToast({
          title: graceChecker.error,
          icon: 'none',
        });
        return true;
      }
      return false;
    },
    // 获取验证码
    async getCodeClick() {
      // 验证
      if (this.getCodeClickFront()) {
        return false
      }
      wx.showLoading({
        title: '数据请求中...',
      })
      this.setData({
        disabled: true
      })
      const [_, err] = await awaitWrap(UserApi.sendSms(this.data.username));
      wx.hideLoading();
      if (err) {
        console.log(err);
        wx.showToast({
          title: err.msg,
          icon: 'none'
        })
        this.setData({
          disabled: false
        })
        return false
      }
      const authTimer = setInterval(() => {
        let timer = this.data.timer
        this.setData({
          timer: timer - 1,
          codeMs: timer - 1 + '秒后重试'
        })
        if (this.data.timer <= 0) {
          this.setData({
            timer: 60,
            codeMs: '获取验证码',
            disabled: false,
          })
          clearInterval(authTimer);
        }
      }, 1000);
    }
  }
})
