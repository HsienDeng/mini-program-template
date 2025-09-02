// components/hyun-cell/index.js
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
    title: {
      type: String,
      defaulta: "默认标题"
    },
    rightText: {
      type: String,
      value: "更多"
    },
    iconSrc: {
      type: String,
      value: ""
    },
    showRight: {
      type: Boolean,
      value: true
    },
    showLeft: {
      type: Boolean,
      value: true
    },
    // 是否显示hoverClass
    hoverClass: {
      type: Boolean,
      value: true
    },
    // 右侧slot是否接着显示Arrow图标
    showSlotArrow: {
      type: Boolean,
      value: false
    }
  },

  /**
   * 组件的方法列表
   */
  methods: {
    handleHoverEvent(e) {
      console.log(e);
    },
  }
})
