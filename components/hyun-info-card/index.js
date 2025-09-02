// components/hyun-info-card/index.js
Component({
  options: {
    styleIsolation: 'shared',
    multipleSlots: true
  },
  externalClasses: ['card-component', 'custom-class'],
  /**
   * 组件的属性列表
   */
  properties: {
    // 大小
    size: {
      type: String,
      value: 'default'
    },
    round: {
      type: Boolean,
      value: true
    },
    // 图片是否圆形
    imgRound: {
      type: Boolean,
      value: false
    },
    imgUrl: {
      type: String,
      default: null
    },
    // 左侧Icon，优先级低于ImgUrl
    leftIcon: {
      type: String,
      default: null
    },
    titleText: {
      type: String,
      default: ""
    },
    descText: {
      type: String,
      default: ""
    }
  },

  /**
   * 组件的初始数据
   */
  data: {

  },

  /**
   * 组件的方法列表
   */
  methods: {

  }
})
