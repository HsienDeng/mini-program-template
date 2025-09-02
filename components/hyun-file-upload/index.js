const CONFIG = require('common/api.config');
const FormData = require('common/utils/formData')
import { awaitWrapV1 } from "common/utils/ghc"

Component({
  options: {
    styleIsolation: 'apply-shared'
  },
  /**
   * 组件的属性列表
   */
  properties: {
    // 最多可以选择的文件个数
    count: {
      type: Number,
      value: 9
    },
    // 类型
    mediaType: {
      type: Array,
      value: ["image"]
    },
    fileList: {
      type: Array,
      value: [],
      observer: function (fullValue) {
        let is = true;
        for (let i = 0; i < fullValue.length; i++) {
          const element = fullValue[i];
          if (!element.tempFilePath) {
            is = false
          }
        }
        if (!is) return false
        if (this.data.tempFiles.length <= 0) {
          const tempFiles = fullValue;
          this.setData({
            tempFiles: tempFiles
          })
          console.log(this.data.tempFiles);
        }
      }
    },
    fileSize: {
      type: Number,
      value: 2
    }
  },

  /**
   * 组件的初始数据
   */
  data: {
    // 文件列表
    tempFiles: []
  },

  /**
   * 组件的方法列表
   */
  methods: {
    handleDeleteFile(event) {
      const index = event.currentTarget.dataset.index
      const deleteFile = this.data.tempFiles[index];
      const tempFiles = this.data.tempFiles;
      tempFiles.splice(index, 1)
      this.setData({
        tempFiles: tempFiles
      })
      this.triggerEvent("delete", {
        fileId: deleteFile.fileId,
        file: deleteFile
      })
    },
    handleUploadFile() {
      const _this = this;
      wx.chooseMedia({
        count: this.data.count,
        mediaType: this.data.mediaType,
        async success(res) {
          await _this.uploadFileFunction(res.tempFiles);
        }
      })
    },
    // 循环处理
    async uploadFileFunction(tempFilePaths) {
      const tempList = this.data.tempFiles;
      tempList.push(...tempFilePaths);
      // 添加进临时文件中
      this.setData({
        tempFiles: tempList
      })
      for (let i = 0; i < tempFilePaths.length; i++) {
        const element = tempFilePaths[i];
        await this.requestFileFunctionRead(element);
      }
    },
    /**
     * 文件上传到文件系统
     * @param {*} tempFile 
     */
    async requestFileFunctionRead(tempFile) {
      wx.showLoading({
        title: '文件上传中...',
      })
      const [data, error] = await awaitWrapV1(this.requestFileFunction(tempFile));
      wx.hideLoading();
      if (error) {
        wx.showToast({
          title: '文件上传失败！',
          icon: 'none'
        })
        return false
      }
      tempFile['fileId'] = data.id;
      this.triggerEvent("success", {
        fileId: data.id,
        file: data
      })
    },
    // 文件最终上传
    requestFileFunction(file) {
      return new Promise((resolve, reject) => {
        //判断文件类型和大小
        if (!this.beforeAvatarUpload(file)) {
          this.loading = false;
          reject(file)
        }
        const resultData = new FormData();
        resultData.appendFile("file", file.tempFilePath);
        const data = resultData.getData();
        wx.request({
          url: CONFIG.baseURL + '/system/fileMinio/minioUpload',
          method: "POST",
          header: {
            'content-type': data.contentType,
            Authorization: 'Bearer ' + wx.getStorageSync('token')
          },
          data: data.buffer,
          success({ data }) {
            if (data.code === 200) {
              resolve(data.data)
            } else {
              reject(file)
            }
          }
        });
      })
    },
    beforeAvatarUpload(file) {
      const isJPG = this.data.mediaType.includes(file.fileType);
      const isLt2M = file.size / 1024 / 1024 < this.data.fileSize;
      if (!isJPG) {
        wx.showToast({
          title: `请上传${this.data.mediaType.join(",")}格式文件！`,
          icon: "none"
        })
      }
      if (!isLt2M) {
        wx.showToast({
          title: `上传头像图片大小不能超过 ${this.data.fileSize}MB!`,
          icon: "none"
        })
      }
      return isJPG && isLt2M;
    },
  }
})