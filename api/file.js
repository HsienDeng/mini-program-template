// 文件
import {http} from '../common/utils/request';
/**
 * 获取文件
 */
export function getFile(params) {
	const url = '/system/fileMinio/minioDownloadBase64ById/' + params;
  	return http.get(url);
}

/**
 * 删除
 */
export function delFile(params) {
	const url = '/system/fileMinio/minioDelete/' + params;
  	return http.get(url);
}