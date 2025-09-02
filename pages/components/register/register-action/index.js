// pages/components/register-action/index.js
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
    selectUserType: {
      type: String,
      value: '2'
    }
  },

  /**
   * 组件的初始数据
   */
  data: {
    phonenumber: '',
    password: '',
    password2: "",
    code: '',
    timer: 60,
    disabled: false,
    codeMs: '获取验证码'
  },

  /**
   * 组件的方法列表
   */
  methods: {
    // 注册前的前置操作
    handleRegisterClickFront() {
      const checkRegister = graceChecker.check(this.data, formRule.registerRule2);
      if (!checkRegister) {
        wx.showToast({
          title: graceChecker.error,
          icon: 'none',
        });
        return true;
      }
      if (this.data.password != this.data.password2) {
        wx.showToast({
          title: '两次密码不一致1',
          icon: 'error',
        });
        return true
      }
      return false;
    },
    // 注册
    async handleRegisterClick() {
      if (this.handleRegisterClickFront()) {
        return false;
      }
      const data = {
        phonenumber: this.data.phonenumber,
        username: this.data.phonenumber,
        password: this.data.password,
        code: this.data.code,
        userType: this.data.selectUserType
      };
      wx.showLoading({
        title: '请稍等...',
      })
      const [_, error] = await awaitWrap(UserApi.register(data));
      wx.hideLoading();
      if (error) {
        wx.showToast({
          title: error.msg,
          icon: 'error'
        })
        return false
      }
      wx.showToast({
        title: '注册成功',
      })
      setTimeout(() => {
        //返回登录
        wx.reLaunch({
          url: "/pages/login/index"
        });
      }, 1500)
    },
    goLogin() {
      wx.reLaunch({
        url: "/pages/login/index"
      });
    },
    // 获取验证码的前置操作
    getCodeClickFront() {
      const phoneCheck = graceChecker.check(this.data, formRule.sendCodeRule2);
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
      const [_, err] = await awaitWrap(UserApi.sendSms(this.data.phonenumber, true));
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