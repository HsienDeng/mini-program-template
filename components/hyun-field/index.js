// components/hyun-field/index.js
Component({
  options: {
    multipleSlots: true,
    styleIsolation: 'apply-shared'
  },
  /**
   * 组件的属性列表
   */
  properties: {
    value: {
      type: String | Number,
      observer: function (fullValue) {
        this.setData({
          innerValue: fullValue
        })
        this.value = fullValue;
      }
    },
    title: {
      type: String,
      value: ''
    },
    type: {
      type: String,
      value: ''
    },
    disabled: {
      type: Boolean,
      value: false
    },
    placeholder: {
      type: String,
      value: ''
    },
    textAlign: {
      type: String,
      value: 'right'
    }
  },

  /**
   * 组件的初始数据
   */
  data: {
    innerValue: ''
  },

  /**
   * 组件的方法列表
   */
  methods: {
    changeBlur(event) {
      this.triggerEvent("blur", event.detail.value)
    },
    changeInput(event) {
      const value = event.detail.value;
      this.value = value;
      this.setData({
        innerValue: value
      })
      this.triggerEvent("input", event.detail.value)
    }
  }
})
