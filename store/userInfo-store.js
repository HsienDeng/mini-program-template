import {
  GhcEventStore
} from "./use-store/index"
import {
  awaitWrapV1
} from "common/utils/ghc"
import {
  getFile
} from "api/file.js";
import * as UserApi from "api/user";

const USER_INFO = "userInfo";

const userInfoStore = new GhcEventStore({
  state: {
    token: '',
    username: '',
    userInfo: {},
    userId: '',
    permissions: [],
    selectedTabBar: '首页',
  },
  actions: {
    /**
     * 统一登录方法
     * @param {*} ctx
     * @param {*} params
     */
    loginAction(ctx, params) {
      return new Promise((resolve, reject) => {
        wx.showLoading({
          title: '正在登录...',
          icon: 'loading',
        })
        // 打开首页
        wx.reLaunch({
          url: "/pages/home/index"
        });
        wx.hideLoading();

        // UserApi.login(params).then(res => {
        //   wx.hideLoading();
        //   if (res.code === 200) {
        //     const data = res.data;
        //     ctx.token = data.access_token;
        //     ctx.username = params.username;
        //     this.dispatch("userInfoAction");
        //     // 打开首页
        //     wx.reLaunch({
        //       url: "/pages/home/index"
        //     });
        //   }
        //   resolve(res)
        // }).catch(err => {
        //   wx.hideLoading();
        //   wx.showToast({ title: err.msg, icon: 'none' })
        //   reject(err)
        // })
      })
    },
    /**
     * 获取用户信息，下拉刷新可能会用上
     * @param {*} ctx 
     */
    userInfoAction(ctx) {
      return new Promise((resolve, reject) => {
        UserApi.getUserInfo().then(async infoRes => {
          const {
            user,
            userInfo,
            permissions
          } = infoRes;
          Object.assign(user, userInfo)
          // 回显头像
          if (user.avatar) {
            const [avatar, _] = await awaitWrapV1(getFile(user.avatar));
            let type = JSON.parse(avatar.msg).type
            user['avatarUrl'] = `data:image/${type};base64,${avatar.data}`;
          }
          ctx.userInfo = user;
          ctx.permissions = permissions;
          ctx.userType = user.userType;
        }).then(res => {
          resolve(res)
        }).catch(err => {
          reject(err)
        })
      })
    },
    setPermissions(ctx, permissions) {
      ctx.permissions = permissions;
    },
    setUserName(ctx, username) {
      ctx.username = username;
    },
    setToken(ctx, token) {
      ctx.token = token
    },
    setUserInfoAction(ctx, userInfo) {
      if (userInfo) {
        ctx.userInfo = userInfo
      }
    }
  }
})

export {
  USER_INFO,
  userInfoStore
}