// discover.js
const app = getApp()

Page({
  data: {
    searchKeyword: '',
    loading: false,
    resultCount: 0,
    searchResults: [],
    categories: [
      { id: 'portrait', name: '人像', image: 'https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?w=400', count: 1256 },
      { id: 'landscape', name: '风景', image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400', count: 2341 },
      { id: 'abstract', name: '抽象', image: 'https://images.unsplash.com/photo-1549490349-8643362247b5?w=400', count: 892 },
      { id: '3d', name: '3D', image: 'https://images.unsplash.com/photo-1634017839464-5c339ebe3cb4?w=400', count: 634 },
      { id: 'anime', name: '二次元', image: 'https://images.unsplash.com/photo-1578632767115-351597cf2477?w=400', count: 1523 },
      { id: 'concept', name: '概念设计', image: 'https://images.unsplash.com/photo-1614730341194-75c607400070?w=400', count: 789 }
    ],
    popularWorks: []
  },

  onLoad(options) {
    // 从搜索页面跳转过来
    if (options.search) {
      // 显示键盘
    }

    // 从标签搜索跳转过来
    if (options.tag) {
      const tag = decodeURIComponent(options.tag)
      this.setData({ searchKeyword: tag })
      this.onSearch()
    }

    this.loadPopularWorks()
  },

  // 加载热门作品
  loadPopularWorks() {
    wx.cloud.callFunction({
      name: 'work-list',
      data: {
        page: 1,
        pageSize: 10,
        sortBy: 'likes'
      }
    }).then(res => {
      this.setData({ popularWorks: res.result.data || [] })
    }).catch(err => {
      console.error('加载热门作品失败:', err)
      // 临时使用模拟数据
      this.setData({
        popularWorks: [
          {
            _id: '1',
            title: '星际穿越',
            imageUrl: 'https://images.unsplash.com/photo-1462331940025-496dfbfc7564?w=600',
            likes: 312,
            comments: 67
          },
          {
            _id: '2',
            title: '未来城市',
            imageUrl: 'https://images.unsplash.com/photo-1480796927426-f609979314bd?w=600',
            likes: 256,
            comments: 48
          }
        ]
      })
    })
  },

  // 搜索输入
  onSearchInput(e) {
    this.setData({ searchKeyword: e.detail.value })
  },

  // 执行搜索
  onSearch() {
    if (!this.data.searchKeyword.trim()) {
      wx.showToast({
        title: '请输入搜索关键词',
        icon: 'none'
      })
      return
    }

    this.setData({ loading: true })

    wx.cloud.callFunction({
      name: 'search-works',
      data: {
        keyword: this.data.searchKeyword
      }
    }).then(res => {
      this.setData({
        searchResults: res.result.data || [],
        resultCount: res.result.data.length || 0,
        loading: false
      })
    }).catch(err => {
      console.error('搜索失败:', err)
      this.setData({ loading: false })
      wx.showToast({
        title: '搜索失败',
        icon: 'none'
      })
    })
  },

  // 选择分类
  onCategorySelect(e) {
    const categoryId = e.currentTarget.dataset.id
    wx.switchTab({
      url: '/pages/index/index',
      success: () => {
        const pages = getCurrentPages()
        const currentPage = pages[pages.length - 1]
        if (currentPage.onCategoryChange) {
          currentPage.onCategoryChange({ currentTarget: { dataset: { id: categoryId } } })
        }
      }
    })
  },

  // 更多热门作品
  onMorePopular() {
    wx.switchTab({ url: '/pages/index/index' })
  },

  // 作品详情
  onWorkDetail(e) {
    const id = e.currentTarget.dataset.id
    wx.navigateTo({
      url: `/pages/detail/detail?id=${id}`
    })
  }
})
