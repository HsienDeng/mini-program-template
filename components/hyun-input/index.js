// components/g-input/index.js
import {
  commonProps
} from "./props.js"

Component({
  options: {
    multipleSlots: true,
    styleIsolation: 'apply-shared'
  },
  externalClasses: ['custom-class'],
  lifetimes: {
    created: function () {
      this.value = this.data.value;
      this.setData({
        innerValue: this.value
      });
    }
  },
  properties: {
    value: {
      type: String,
      observer: function (fullValue) {
        this.setData({
          innerValue: fullValue
        })
        this.value = fullValue;
      }
    },
    ...commonProps,
    inputType: {
      type: String,
      value: 'input'
    },
    autoHeight: {
      type: Boolean,
      value: false
    },
    adjustPosition: {
      type: Boolean,
      value: true
    },
    type: {
      type: String,
      value: 'text',
    },
    borderPosition: {
      type: String,
      default: null
    },
    password: Boolean,
    showPassword: {
      type: Boolean,
      value: true
    },
    confirmType: String,
    confirmHold: Boolean,
    alwaysEmbed: Boolean,
    size: String,
    icon: String,
    label: String,
    error: Boolean,
    center: Boolean,
    isLink: Boolean,
    leftIcon: String,
    rightIcon: String,
    autosize: null,
    required: Boolean,
    iconClass: String,
    clickable: Boolean,
    inputAlign: String,
    customStyle: String,
    errorMessage: String,
    arrowDirection: String,
    showWordLimit: Boolean,
    errorMessageAlign: String,
    readonly: {
      type: Boolean,
      observer: 'setShowClear',
    },
    clearable: {
      type: Boolean,
      observer: 'setShowClear',
    },
    border: {
      type: Boolean,
      value: true,
    },
    borderRound: {
      type: Boolean,
      value: false,
    },
    // 是否可清除
    clear: {
      type: Boolean,
      value: false,
    }
  },
  /**
   * 组件的初始数据
   */
  data: {
    innerValue: '',
    focus: false, // 是否获取焦点
    openPasswordEye: false,
    inputBottom: 0,
  },

  /**
   * 组件的方法列表
   */
  methods: {
    onFocus(e) {
      this.setData({
        focus: true,
        inputBottom: e.detail.height
      })
      this.triggerEvent("focus", e.detail)
    },
    onBlur(e) {
      this.setData({
        focus: false,
        inputBottom: 0
      })
      this.triggerEvent("blur", e.detail)
    },
    onInput(event) {
      const {
        value = ''
      } = event.detail || {};
      this.value = value;
      this.emitInputChange();
    },
    emitInputChange() {
      this.setData({
        value: this.value,
        innerValue: this.value
      })
      wx.nextTick(() => {
        this.triggerEvent("input", this.value)
      })
    },
    // 清除输入
    clearInput() {
      this.onInput({ detail: '' })
    },
    // 切换password类型
    switchInputType(e) {
      this.setData({
        openPasswordEye: e.currentTarget.dataset.status === 'no'
      })
    },
  }
})