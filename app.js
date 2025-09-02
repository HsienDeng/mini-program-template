// app.js
import mGraceChecker from './common/utils/graceChecker';
import mFormRule from './common/formRule.config';

App({
  //检查版本更新
  checkVersion: function () {
    const updateManager = wx.getUpdateManager()
    updateManager.onCheckForUpdate(function (res) {
      // 请求完新版本信息的回调
      console.log(res.hasUpdate)
      return (res.hasUpdate)
    })
    updateManager.onUpdateReady(function () {
      wx.showModal({
        title: '更新提示',
        content: '新版本已经准备好，是否重启应用？',
        success(res) {
          if (res.confirm) {
            // 新的版本已经下载好，调用 applyUpdate 应用新版本并重启
            updateManager.applyUpdate()
          }
        }
      })
    })
    updateManager.onUpdateFailed(function () {
      // 新版本下载失败
      wx.showModal({
        title: '已经有新版本',
        content: '请您删除当前小程序，到微信 “发现-小程序” 页，重新搜索打开',
      })
    })
  },
  onLaunch() {
    //检查版本更新
    this.checkVersion();
    // 展示本地存储能力
    const logs = wx.getStorageSync('logs') || []
    logs.unshift(Date.now())
    wx.setStorageSync('logs', logs)

    // 登录
    wx.login({
      success: res => {
        // 发送 res.code 到后台换取 openId, sessionKey, unionId
      }
    })
  },
  setWatcher(page) {
    let data = page.data;
    let watch = page.watch;
    for (let i in watch) {
      let key = i.split('.');
      let nowData = data;
      let lastKey = key[key.length - 1];
      let watchFun = watch[i].handler || watch[i];
      let deep = watch[i].deep;
      this.observe(nowData, lastKey, watchFun, deep, page);
    }
  },
 
  observe(obj, key, watchFun, deep, page) {
    let val = obj[key];
    if (deep && val != null && typeof val === 'object') {
      for (let i in val) {
        this.observe(val, i, watchFun, deep, page);
      }
    }
    let that = this;
    Object.defineProperty(obj, key, {
      configurable: true,
      enumerable: true,
      set: function (value) {
        watchFun.call(page, value, val);
        val = value;
        if (deep) { // 若是深度监听,重新监听该对象，以便监听其属性。
          that.observe(obj, key, watchFun, deep, page);
        }
      },
      get: function () {
        return val;
      }
    })
  },
  globalData: {
    userInfo: null,
    mGraceChecker: mGraceChecker,
    mFormRule: mFormRule,
  }
})