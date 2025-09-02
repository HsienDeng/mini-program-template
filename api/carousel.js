// 随访
import {http} from '../common/utils/request';
/**
 * 轮播图展示
 */
export function getRotatePictures(params) {
	const url = '/system/rotate/getRotatePictures';
  return http.get(url, params);
}
