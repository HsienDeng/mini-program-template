// pages/components/pwd-login/index.js
import graceChecker from "common/utils/graceChecker";
import formRule from "common/formRule.config";
import { getCodeImg, getKey } from "api/user";
import { userInfoStore } from "/store/index";

Component({
  /**
   * 组件的属性列表
   */
  properties: {

  },

  /**
   * 组件的初始数据
   */
  data: {
    username: '',
    password: '',
    uuid: '',
    publicKey: '',
    codeImage: null,
    pageLoading: false,
  },

  /**
   * 组件的方法列表
   */
  methods: {
    handleLoginClick() {
      if (!this.handleLoginClickFront()) {
        return false
      }
      this.setData({ pageLoading: true })
      userInfoStore.dispatch("loginAction", {
        username: this.data.username,
        password: this.data.password,
        uuid: this.data.uuid,
        code: this.data.code,
      }).catch(err => {
        this.setData({ pageLoading: false })
        this.getAuthCode()
        this.setData({ code: "" })
      })
    },
    /**
     * 登录前的前置操作
     * @returns {boolean}
     */
    handleLoginClickFront() {
      const check = graceChecker.check(this.data, formRule.loginByPassRule);
      if (!check) {
        wx.showToast({
          title: graceChecker.error,
          icon: 'none',
        });
      }
      return check
    },
    // 获取验证码
    getAuthCode() {
      getCodeImg().then(res => {
        if (res.code === 200 && res.img) {
          const codeImage = 'data:image/jpeg;base64,' + res.img;
          const uuid = res.uuid;
          this.setData({
            codeImage: codeImage,
            uuid: uuid
          })
        } else {
          wx.showToast({
            title: '获取验证码失败',
          })
        }
      })
    }
  },

  lifetimes: {
    attached() {
      // 在组件实例进入页面节点树时执行
      this.getAuthCode();
    }
  }
})
