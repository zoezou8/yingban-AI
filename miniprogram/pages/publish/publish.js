// publish.js
const app = getApp()

Page({
  data: {
    imageUrl: '',
    title: '',
    description: '',
    categories: [
      { id: 'portrait', name: '人像' },
      { id: 'landscape', name: '风景' },
      { id: 'abstract', name: '抽象' },
      { id: '3d', name: '3D' },
      { id: 'anime', name: '二次元' },
      { id: 'concept', name: '概念设计' },
      { id: 'other', name: '其他' }
    ],
    categoryIndex: -1,
    selectedTags: [],
    showTagInput: false,
    tagInput: '',
    recommendedTags: ['AI', '创意', '艺术', '设计', '未来'],
    publishing: false
  },

  onLoad(options) {
    // 从AI创作页面传递过来的图片
    if (options.imageUrl) {
      this.setData({ imageUrl: decodeURIComponent(options.imageUrl) })
    }
    if (options.prompt) {
      const prompt = decodeURIComponent(options.prompt)
      this.setData({
        description: prompt
      })
    }
  },

  // 选择图片
  onChooseImage() {
    wx.chooseMedia({
      count: 1,
      mediaType: ['image'],
      sourceType: ['album', 'camera'],
      success: (res) => {
        const tempFilePath = res.tempFiles[0].tempFilePath
        this.setData({ imageUrl: tempFilePath })
      }
    })
  },

  // 输入标题
  onTitleInput(e) {
    this.setData({ title: e.detail.value })
  },

  // 输入描述
  onDescriptionInput(e) {
    this.setData({ description: e.detail.value })
  },

  // 选择分类
  onCategoryChange(e) {
    this.setData({ categoryIndex: parseInt(e.detail.value) })
  },

  // 显示标签输入
  onAddTagButton() {
    this.setData({ showTagInput: true })
  },

  // 输入标签
  onTagInput(e) {
    this.setData({ tagInput: e.detail.value })
  },

  // 添加标签
  onAddTag() {
    const tag = this.data.tagInput.trim()
    if (!tag) {
      this.setData({ showTagInput: false })
      return
    }

    if (this.data.selectedTags.includes(tag)) {
      wx.showToast({
        title: '标签已存在',
        icon: 'none'
      })
      return
    }

    if (this.data.selectedTags.length >= 5) {
      wx.showToast({
        title: '最多添加5个标签',
        icon: 'none'
      })
      return
    }

    this.setData({
      selectedTags: [...this.data.selectedTags, tag],
      tagInput: '',
      showTagInput: false
    })
  },

  // 选择推荐标签
  onSelectTag(e) {
    const tag = e.currentTarget.dataset.tag
    if (this.data.selectedTags.includes(tag)) {
      wx.showToast({
        title: '标签已存在',
        icon: 'none'
      })
      return
    }

    if (this.data.selectedTags.length >= 5) {
      wx.showToast({
        title: '最多添加5个标签',
        icon: 'none'
      })
      return
    }

    this.setData({
      selectedTags: [...this.data.selectedTags, tag]
    })
  },

  // 移除标签
  onRemoveTag(e) {
    const index = e.currentTarget.dataset.index
    const tags = this.data.selectedTags.filter((_, i) => i !== index)
    this.setData({ selectedTags: tags })
  },

  // 发布作品
  onPublish() {
    // 验证
    if (!this.data.imageUrl) {
      wx.showToast({
        title: '请选择图片',
        icon: 'none'
      })
      return
    }

    if (!this.data.title.trim()) {
      wx.showToast({
        title: '请输入作品标题',
        icon: 'none'
      })
      return
    }

    if (this.data.categoryIndex < 0) {
      wx.showToast({
        title: '请选择分类',
        icon: 'none'
      })
      return
    }

    this.setData({ publishing: true })

    // 上传图片到云存储
    wx.cloud.uploadFile({
      cloudPath: `works/${Date.now()}.png`,
      filePath: this.data.imageUrl
    }).then(res => {
      const fileID = res.fileID

      // 调用云函数发布作品
      return wx.cloud.callFunction({
        name: 'work-publish',
        data: {
          imageUrl: fileID,
          title: this.data.title,
          description: this.data.description,
          category: this.data.categories[this.data.categoryIndex].id,
          tags: this.data.selectedTags
        }
      })
    }).then(res => {
      this.setData({ publishing: false })

      wx.showToast({
        title: '发布成功',
        icon: 'success'
      })

      setTimeout(() => {
        wx.switchTab({
          url: '/pages/index/index'
        })
      }, 1500)
    }).catch(err => {
      console.error('发布失败:', err)
      this.setData({ publishing: false })

      wx.showToast({
        title: '发布失败',
        icon: 'none'
      })
    })
  }
})
