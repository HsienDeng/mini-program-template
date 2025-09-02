/***
 * eg:
 * http.get(url, params, config).then().cathc();
 * http.get(url, params, config).then().cathc();
 * config是可选参数， 如果传入则高于全局配置
 * 参考地址： http://miniprogram-network.newfuture.cc/request/
 */
import {
  REQUEST
} from 'miniprogram-request';
import { userInfoStore } from "/store/index";
const CONFIG = require('../../common/api.config');

REQUEST.Defaults.baseURL = CONFIG.baseURL;
REQUEST.Defaults.transformResponse = REQUEST.transformRequestResponseOkData;

const statusCodeHandle = (status) => {
  switch (status) {
    // 401: 未登录状态
    case 401:
      wx.removeStorageSync('token');
      wx.reLaunch({
        url: "/pages/login/index"
      });
      return '登录过期，请重新登录';
      break;
      // 403 token过期
    case 403:
      wx.removeStorageSync('token');
      wx.reLaunch({
        url: "/pages/login/index"
      });
      return '权限失效，请重新登录';
      break;
      // 404请求不存在
    case 404:
      return '请求的资源不存在';
      break;
    case 500:
      return 500;
      break;
    default:
      return "未知错误";
  }
};
const codeHandle = (status) => {
  switch (status) {
    // 401: 未登录状态
    case 401:
      wx.removeStorageSync('token');
      wx.reLaunch({
        url: "/pages/login/index"
      });
      return '登录过期，请重新登录';
      break;
      // 403 token过期
    case 403:
      wx.removeStorageSync('token');
      wx.reLaunch({
        url: "/pages/login/index"
      });
      return '权限失效，请重新登录';
      break;
      // 404请求不存在
    case 404:
      return '请求的资源不存在';
      break;
    default:
      return null;
  }
};

const http = {
  config: function () {
    var header = {
      "Content-Type": "application/json;charset=UTF-8"
    }
    userInfoStore.onState("token", (token) => {
      if (token) {
        header.Authorization = 'Bearer ' + token;
      }
    })

    return {
      headers: header
    };
  },
  post: function (url, data, config = null) {
    if (!config) {
      config = this.config();
    }
    return new Promise((resolve, reject) => {
      REQUEST.post(url, data, config).then((res) => {
        var data = res.data;
        if (res.statusCode == 200) {
          //api返回的错误信息
          if (data.code !== 200) {
            //已知的错误信息处理
            const msg = codeHandle(data.code);
            if (msg !== null) {
              data.msg = msg;
            }
            //返回错误
            reject(data);
          } else {
            //返回成功
            resolve(data);
          }
        } else {
          const msg = statusCodeHandle(res.statusCode);
          const data = {
            "code": res.statusCode,
            "msg": msg
          };
          reject(data);
        }
      });
    });
  },
  get: function (url, data, config = null) {
    if (!config) {
      config = this.config();
    }
    return new Promise((resolve, reject) => {
      REQUEST.get(url, data, config).then((res) => {
        var data = res.data;
        if (res.statusCode == 200) {
          //api返回的错误信息
          if (data.code !== 200) {
            //已知的错误信息处理
            const msg = codeHandle(data.code);
            if (msg !== null) {
              data.msg = msg;
            }
            //返回错误
            reject(data);
          } else {
            //返回成功
            resolve(data);
          }
        } else {
          const msg = statusCodeHandle(res.statusCode);
          const data = {
            "code": res.statusCode,
            "msg": msg
          };
          reject(data);
        }
      });
    });
  },
  delete: function (url, data, config = null) {
    if (!config) {
      config = this.config();
    }
    return new Promise((resolve, reject) => {
      REQUEST.delete(url, data, config).then((res) => {
        var data = res.data;
        if (res.statusCode == 200) {
          //api返回的错误信息
          if (data.code !== 200) {
            //已知的错误信息处理
            const msg = codeHandle(data.code);
            if (msg !== null) {
              data.msg = msg;
            }
            //返回错误
            reject(data);
          } else {
            //返回成功
            resolve(data);
          }
        } else {
          const msg = statusCodeHandle(res.statusCode);
          const data = {
            "code": res.statusCode,
            "msg": msg
          };
          reject(data);
        }
      });
    });
  },
};


export {
  http
};
