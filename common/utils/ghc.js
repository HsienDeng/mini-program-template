import moment from "./moment.min";

/**
 * 包装await
 * @param {Promise} promise
 * @param {String} dataKey 解析的key
 */
export function awaitWrap(promise, dataKey = "data") {
  return promise.then(res => [res[dataKey], null]).catch(err => [null, err])
}

/**
 * 重载awaitWrap
 * @param {Promise} promise
*/
export function awaitWrapV1(promise) {
  return promise.then(res => [res, null]).catch(err => [null, err])
}

export function formatDate(date, format = 'YYYY-MM-DD') {
  //字符串类型尾部多了个空格
  if(typeof date === 'string'){
    date = date.trim();
  }
  return moment(date).format(format);
}

export const formatTime = date => {
  const year = date.getFullYear()
  const month = date.getMonth() + 1
  const day = date.getDate()
  const hour = date.getHours()
  const minute = date.getMinutes()
  const second = date.getSeconds()

  return `${[year, month, day].map(formatNumber).join('-')} ${[hour, minute, second].map(formatNumber).join(':')}`
}


export function formatNumber(n) {
  n = n.toString()
  return n[1] ? n : `0${n}`
}

/**
 * actionSheet 插件，页面显示需要name属性，添加name
 */
export function setActionSheet (data, key) {
  data.map(item => {
    item.name = item[key];
    return item;
  });
  return data;
}
