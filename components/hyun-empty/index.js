// components/hyun-empty/index.js
Component({
  options: {
    multipleSlots: true,
    styleIsolation: 'apply-shared'
  },
  externalClasses: ['custom-class'],
  /**
   * 组件的属性列表
   */
  properties: {
    icon: {
      type: String,
      value: "icon-empty"
    },
    description: {
      type: String,
      value: "暂无数据"
    }
  },

})
