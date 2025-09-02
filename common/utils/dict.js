import * as dictApi from 'api/dict'

/**
 * 获取多个字典数据
 * @param {*} types 
 */
export async function getMultipleDict(types) {
  if (types.length <= 0) {
    return Promise.resolve([]);
  }
  return new Promise((reject, resolve) => {
    const temp = [];
    const data = {};
    for (const item of types) {
      temp.push(
        dictApi.getDictData(item).then((res) => {
          data[item] = res.data;
          return data;
        })
      );
    }

    Promise.all(temp)
      .then((res) => {
        return reject(res[0]);
      })
      .catch((err) => {
        return resolve(err);
      });
  });
}

//解释Dict字典
export function explainDict(dictList, dictValue) {
  let label = dictList.find(item => item.dictValue === dictValue);
  if (label) {
    return label.dictLabel;
  }
  return ""
}
