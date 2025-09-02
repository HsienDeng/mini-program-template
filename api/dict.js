// 字典api
import {http} from '../common/utils/request';
/**
 * 获取全部字典数据
 * */
export function getDictData(params){
  const url = '/system/dict/data/type/' + params;
  return http.get(url);
}

/**
 * 获取岗位
 */
export function getDeptDict(){
  const url = '/system/dept/list';
  return http.get(url);
}


