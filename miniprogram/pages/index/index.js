// index.js - 首页逻辑
const app = getApp()

Page({
  data: {
    featured: [
      {
        image: 'https://images.unsplash.com/photo-1578632767115-351597cf2477?w=600',
        title: '二次元精选AI作品',
        author: 'Haao'
      },
      {
        image: 'https://images.unsplash.com/photo-1614730341194-75c607400070?w=600',
        title: '复杂的高科技类别',
        author: 'AI'
      }
    ],
    tags: [
      { id: 'all', name: '所有' },
      { id: 'follow', name: '❤️ 关注' },
      { id: 'game', name: '🎮 游戏' },
      { id: 'art', name: '🎨 艺术' },
      { id: 'sports', name: '⚽ 体育' }
    ],
    currentTag: 'all',
    works: [],
    loading: false,
    hasMore: true,
    page: 1,
    pageSize: 10
  },

  onLoad() {
    this.loadWorks()
  },

  onShow() {
    if (this.data.works.length === 0) {
      this.loadWorks()
    }
  },

  onReachBottom() {
    if (!this.data.loading && this.data.hasMore) {
      this.loadWorks()
    }
  },

  onPullDownRefresh() {
    this.setData({
      page: 1,
      works: [],
      hasMore: true
    })
    this.loadWorks()
    wx.stopPullDownRefresh()
  },

  // 加载作品列表
  loadWorks() {
    if (this.data.loading) return

    this.setData({ loading: true })

    // 调用云函数获取作品列表
    wx.cloud.callFunction({
      name: 'work-list',
      data: {
        tag: this.data.currentTag,
        page: this.data.page,
        pageSize: this.data.pageSize
      }
    }).then(res => {
      const newWorks = res.result.data || []
      this.setData({
        works: this.data.works.concat(newWorks),
        hasMore: newWorks.length >= this.data.pageSize,
        page: this.data.page + 1,
        loading: false
      })
    }).catch(err => {
      console.error('加载作品失败:', err)
      this.setData({ loading: false })
      // 临时使用模拟数据
      this.loadMockWorks()
    })
  },

  // 模拟数据
  loadMockWorks() {
    const mockWorks = [
      {
        _id: '1',
        title: '未来城市：光之柱',
        imageUrl: 'https://images.unsplash.com/photo-1480796927426-f609979314bd?w=800',
        authorAvatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=100',
        authorName: '艺术家A',
        likes: 128
      },
      {
        _id: '2',
        title: '星际穿越',
        imageUrl: 'https://images.unsplash.com/photo-1462331940025-496dfbfc7564?w=800',
        authorAvatar: 'https://images.unsplash.com/photo-1527980965255-d3b416303d12?w=100',
        authorName: '设计师B',
        likes: 256
      },
      {
        _id: '3',
        title: '梦境森林',
        imageUrl: 'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?w=800',
        authorAvatar: 'https://images.unsplash.com/photo-1599566150163-29194dcabd36?w=100',
        authorName: '创作者C',
        likes: 89
      }
    ]

    this.setData({
      works: this.data.works.concat(mockWorks),
      hasMore: false,
      loading: false
    })
  },

  // 标签切换
  onTagChange(e) {
    const tag = e.currentTarget.dataset.tag
    if (tag === this.data.currentTag) return

    this.setData({
      currentTag: tag,
      page: 1,
      works: [],
      hasMore: true
    })
    this.loadWorks()
  },

  // 精选卡片点击
  onFeaturedTap(e) {
    const index = e.currentTarget.dataset.index
    wx.showToast({
      title: `精选${index + 1}`,
      icon: 'none'
    })
  },

  // 中间发布按钮点击
  onPublish() {
    wx.navigateTo({
      url: '/pages/publish/publish'
    })
  },

  // 跳转到消息页面
  goToMessage() {
    wx.navigateTo({
      url: '/pages/message/message'
    })
  },

  // 查看作品详情
  onWorkDetail(e) {
    const id = e.currentTarget.dataset.id
    wx.navigateTo({
      url: `/pages/detail/detail?id=${id}`
    })
  }
})
