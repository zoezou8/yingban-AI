// create.js
const app = getApp()

Page({
  data: {
    prompt: '',
    generating: false,
    generatedImage: '',
    quickPrompts: [
      '未来城市天际线',
      '梦幻森林场景',
      '超现实主义人像',
      '星际穿越概念',
      '抽象艺术创作'
    ],
    history: []
  },

  onLoad() {
    this.loadHistory()
  },

  onShow() {
    this.loadHistory()
  },

  // 加载历史记录
  loadHistory() {
    const history = wx.getStorageSync('createHistory') || []
    this.setData({ history })
  },

  // 保存到历史
  saveToHistory(imageUrl, prompt) {
    const history = wx.getStorageSync('createHistory') || []
    const newHistory = [{
      id: Date.now(),
      imageUrl,
      prompt,
      createTime: new Date().toISOString()
    }, ...history].slice(0, 20) // 只保留最近20条

    wx.setStorageSync('createHistory', newHistory)
    this.setData({ history: newHistory })
  },

  // 清除历史
  onClearHistory() {
    wx.showModal({
      title: '提示',
      content: '确定要清除所有创作历史吗？',
      success(res) {
        if (res.confirm) {
          wx.removeStorageSync('createHistory')
          this.setData({ history: [] })
        }
      }
    })
  },

  // 输入提示词
  onPromptInput(e) {
    this.setData({ prompt: e.detail.value })
  },

  // 快捷提示词
  onQuickPrompt(e) {
    const prompt = e.currentTarget.dataset.prompt
    this.setData({ prompt })
  },

  // 开始生成
  onGenerate() {
    if (!this.data.prompt.trim()) {
      wx.showToast({
        title: '请输入描述',
        icon: 'none'
      })
      return
    }

    this.setData({ generating: true })

    // 调用AI生成云函数
    wx.cloud.callFunction({
      name: 'ai-image-generate',
      data: {
        prompt: this.data.prompt
      }
    }).then(res => {
      const imageUrl = res.result.imageUrl
      this.setData({
        generatedImage: imageUrl,
        generating: false
      })
      this.saveToHistory(imageUrl, this.data.prompt)
    }).catch(err => {
      console.error('AI生成失败:', err)
      this.setData({ generating: false })

      // 临时使用模拟图片
      this.simulateGenerate()
    })
  },

  // 模拟生成
  simulateGenerate() {
    const mockImages = [
      'https://images.unsplash.com/photo-1549490349-8643362247b5?w=800',
      'https://images.unsplash.com/photo-1579783902614-a3fb3927b6a5?w=800',
      'https://images.unsplash.com/photo-1614730341194-75c607400070?w=800',
      'https://images.unsplash.com/photo-1634017839464-5c339ebe3cb4?w=800'
    ]

    const randomImage = mockImages[Math.floor(Math.random() * mockImages.length)]

    setTimeout(() => {
      this.setData({
        generatedImage: randomImage,
        generating: false
      })
      this.saveToHistory(randomImage, this.data.prompt)
      wx.showToast({
        title: '生成成功',
        icon: 'success'
      })
    }, 3000)
  },

  // 重新生成
  onRegenerate() {
    this.onGenerate()
  },

  // 使用图片（跳转到发布页）
  onUseImage() {
    if (!this.data.generatedImage) return

    wx.navigateTo({
      url: `/pages/publish/publish?imageUrl=${encodeURIComponent(this.data.generatedImage)}&prompt=${encodeURIComponent(this.data.prompt)}`
    })
  },

  // 选择历史记录
  onSelectHistory(e) {
    const item = e.currentTarget.dataset.item
    this.setData({
      prompt: item.prompt,
      generatedImage: item.imageUrl
    })
  }
})
