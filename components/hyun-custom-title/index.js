// components/custom-title/index.js
const app = getApp();
Component({
  options: {
    styleIsolation: 'apply-shared'
  },
  lifetimes: {
    attached: function () {
      const systemInfo = wx.getSystemInfoSync();
      const capsuleInfo = wx.getMenuButtonBoundingClientRect();
      const realTop = capsuleInfo.top - systemInfo.statusBarHeight;
      const contentHeight = capsuleInfo.height + realTop * 2;
      this.setData({
        contentHeight,
        systemInfo,
        capsuleInfo
      });
      this.triggerEvent("getStatusBarHeight", contentHeight + systemInfo.statusBarHeight)
    }
  },

  properties: {
    isHome: {
      type: Boolean,
      value: false
    },
    title: {
      type: String,
      value: "智慧随访系统"
    },
    capsuleText: {
      type: String,
      value: ""
    }
  },

  /**
   * 组件的初始数据
   */
  data: {
    contentHeight: 0,
    systemInfo: {},
    capsuleInfo: {},
    statusBarHeight: '',
  },

  methods: {
    back() {
      wx.navigateBack({
        delta: 1
      })
    },
    capsuleClick() {
      this.triggerEvent("capsule")
    }
  }
})