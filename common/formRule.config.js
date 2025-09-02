/*
 * 应用表单校验相关配置
 * 依赖：graceChecker.js 进行校验
 *
 * 使用：引入该js到页面，let res = graceChecker.check({phoneNo:"",code:""},formRule.loginRule)
 */

export default {
  /* 用户密码登录 */
  loginByPassRule: [{
    name: 'username',
    checkType: 'notnull',
    checkRule: '',
    errorMsg: '手机号不能为空'
  }, {
    name: 'username',
    checkType: 'phoneno',
    checkRule: '',
    errorMsg: '手机号格式不正确'
  }, {
    name: 'password',
    checkType: 'notnull',
    checkRule: '',
    errorMsg: '密码不能为空'
  }, {
    name: 'code',
    checkType: 'notnull',
    checkRule: '',
    errorMsg: '验证码不能为空'
  }],

  /* 用户验证码登录 */
  loginByCodeRule: [{
    name: 'username',
    checkType: 'notnull',
    checkRule: '',
    errorMsg: '手机号不能为空'
  }, {
    name: 'username',
    checkType: 'phoneno',
    checkRule: '',
    errorMsg: '手机号格式不正确'
  }, {
    name: 'code',
    checkType: 'string',
    checkRule: '4',
    errorMsg: '请输入4位验证码'
  }],

  /* 发送验证码验证手机号 */
  sendCodeRule: [{
    name: 'username',
    checkType: 'notnull',
    checkRule: '',
    errorMsg: '手机号不能为空'
  }, {
    name: 'username',
    checkType: 'phoneno',
    checkRule: '',
    errorMsg: '手机号格式不正确'
  }],

  sendCodeRule2: [{
    name: 'phonenumber',
    checkType: 'notnull',
    checkRule: '',
    errorMsg: '手机号不能为空'
  }, {
    name: 'phonenumber',
    checkType: 'phoneno',
    checkRule: '',
    errorMsg: '手机号格式不正确'
  }],

  /* 用户注册 */
  registerRule1: [{
    name: 'phone',
    checkType: 'notnull',
    checkRule: '',
    errorMsg: '手机号不能为空'
  }],
  /* 用户注册2 */
  registerRule2: [{
      name: 'phonenumber',
      checkType: 'notnull',
      checkRule: '',
      errorMsg: '手机号不能为空'
    },
    {
      name: 'phonenumber',
      checkType: 'phoneno',
      checkRule: '',
      errorMsg: '手机号格式不正确'
    },
    {
      name: 'password',
      checkType: 'password',
      checkRule: '',
      errorMsg: '密码必须包含字母、数字或符号的至少两种组合，且密码长度不小于8位'
    }, {
      name: 'password2',
      checkType: 'password',
      checkRule: '',
      errorMsg: '密码必须包含字母、数字或符号的至少两种组合，且密码长度不小于8位'
    }, {
      name: 'code',
      checkType: 'notnull',
      checkRule: '',
      errorMsg: '验证码不能为空'
    }
  ],
  /* 密码重置 */
  resetPasswordRule: [{
    name: 'mobile',
    checkType: 'notnull',
    checkRule: '',
    errorMsg: '手机号不能为空'
  }, {
    name: 'mobile',
    checkType: 'phoneno',
    checkRule: '',
    errorMsg: '手机号格式不正确'
  }, {
    name: 'code',
    checkType: 'string',
    checkRule: '4',
    errorMsg: '请输入4位验证码'
  }, {
    name: 'password',
    checkType: 'password',
    checkRule: '',
    errorMsg: '密码必须包含字母、数字或符号的至少两种组合，且密码长度不小于8位'
  }],

  /* 密码修改 */
  updatePasswordRule: [{
    name: 'oldPassword',
    checkType: 'password',
    checkRule: '',
    errorMsg: '密码长度不小于8位，要求包含字母、数字或字符至少两种组合。'
  }, {
    name: 'newPassword',
    checkType: 'password',
    checkRule: '',
    errorMsg: '密码长度不小于8位，要求包含字母、数字或字符至少两种组合。'
  }],

  updateInfoRule: [{
    name: 'userName',
    checkType: 'notnull',
    checkRule: '',
    errorMsg: '姓名不能为空'
  }],
  /* 医生个人信息*/
  doctorInfoRule: [{
      name: 'userNumber',
      checkType: 'notnull',
      checkRule: '',
      errorMsg: '医生编号不能为空'
    },
    {
      name: 'nickName',
      checkType: 'notnull',
      checkRule: '',
      errorMsg: '姓名不能为空'
    },
    {
      name: 'sex',
      checkType: 'notnull',
      checkRule: '',
      errorMsg: '性别不能为空'
    },
    {
      name: 'idCard',
      checkType: 'notnull',
      checkRule: '',
      errorMsg: '身份证号不能为空'
    },
    {
      name: 'phonenumber',
      checkType: 'notnull',
      checkRule: '',
      errorMsg: '手机号不能为空'
    },
    {
      name: 'workHospital',
      checkType: 'notnull',
      checkRule: '',
      errorMsg: '就职医院不能为空'
    },
    {
      name: 'deptId',
      checkType: 'notnull',
      checkRule: '',
      errorMsg: '科室不能为空'
    },
    {
      name: 'rank',
      checkType: 'notnull',
      checkRule: '',
      errorMsg: '职称不能为空'
    }
  ],
  /* 患者个人信息*/
  patientInfoRule: [{
      name: 'userNumber',
      checkType: 'notnull',
      checkRule: '',
      errorMsg: '编号不能为空'
    },
    {
      name: 'nickName',
      checkType: 'notnull',
      checkRule: '',
      errorMsg: '姓名不能为空'
    },
    {
      name: 'idCard',
      checkType: 'notnull',
      checkRule: '',
      errorMsg: '身份证号不能为空'
    },
    {
      name: 'phonenumber',
      checkType: 'notnull',
      checkRule: '',
      errorMsg: '手机号不能为空'
    },
    {
      name: 'smokingHistory',
      checkType: 'notnull',
      checkRule: '',
      errorMsg: '吸烟史不能为空'
    },
    {
      name: 'drinkingHistory',
      checkType: 'notnull',
      checkRule: '',
      errorMsg: '饮酒史不能为空'
    }
  ]
};