// pages/custom-tab-bar/index.js
import { userInfoStore } from "/store/index"

Component({
  options: {
    styleIsolation: 'apply-shared'
  },
  /**
   * 组件的初始数据
   */
  data: {
    isShow: true,
    // 选中的 tab 
    selected: '首页',
    color: "#7A7E83",
    selectedColor: "#2c84ef",
    // 菜单列表
    list: [{
        "pagePath": "/pages/home/index",
        "text": "首页",
        "iconPath": "icon-home"
      },
      {
        "pagePath": "/pages/profile/index",
        "text": "我的",
        "iconPath": "icon-user"
      }
    ]
  },
  pageLifetimes: {},
  lifetimes: {
    ready: function () {
    }
  },

  /**
   * 组件的方法列表
   */
  methods: {
    onChange(e) {
      const item = e.currentTarget.dataset.item;
      this.setData({
        selected: item.text
      })
      userInfoStore.setState("selectedTabBar", item.text)
      wx.switchTab({
        url: item.pagePath
      })
    },
    // 重新加载方法，使用了tabbar的页面调用, 解决微信小程序切换会刷新导致selected不准确
    reload(selected) {
      if (!selected) {
          userInfoStore.onState("selectedTabBar", (selectedTabBar) => {
          this.setData({
            selected: selectedTabBar
          })
        })
      } else {
        const selectedName = this.data.list[selected].text
        userInfoStore.setState("selectedTabBar", selectedName)
        this.setData({
          selected: selectedName
        })
      }
    }
  }
})