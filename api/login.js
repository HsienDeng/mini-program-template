// 登录
import {http} from '../common/utils/request';
/**
 * 获取微信sessionkey
 * */
export function getSessionKey(code){
  const url = '/';
  return http.post(url, {
		action: 'getSession',
		code: code
	});
}
