// profile.js
const app = getApp()

Page({
  data: {
    userInfo: {
      avatarUrl: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=200',
      nickName: 'AI创作者',
      bio: '让创意在这里绽放'
    },
    userStats: {
      works: 0,
      likes: 0,
      followers: 0,
      following: 0
    },
    myWorks: []
  },

  onShow() {
    this.loadUserInfo()
    this.loadMyWorks()
  },

  // 加载用户信息
  loadUserInfo() {
    const app = getApp()
    if (app.globalData.userInfo) {
      this.setData({ userInfo: app.globalData.userInfo })
    }
  },

  // 加载我的作品
  loadMyWorks() {
    wx.cloud.callFunction({
      name: 'user-works',
      data: { page: 1, pageSize: 6 }
    }).then(res => {
      this.setData({
        myWorks: res.result.data || [],
        'userStats.works': res.result.total || 0
      })
    }).catch(err => {
      console.error('加载作品失败:', err)
    })
  },

  // 编辑资料
  onEditProfile() {
    wx.showToast({
      title: '功能开发中',
      icon: 'none'
    })
  },

  // 我的作品
  onMyWorks() {
    wx.showToast({
      title: '功能开发中',
      icon: 'none'
    })
  },

  // 我的喜欢
  onMyLikes() {
    wx.showToast({
      title: '功能开发中',
      icon: 'none'
    })
  },

  // 我的收藏
  onMyCollects() {
    wx.showToast({
      title: '功能开发中',
      icon: 'none'
    })
  },

  // 浏览历史
  onMyHistory() {
    wx.showToast({
      title: '功能开发中',
      icon: 'none'
    })
  },

  // 去创作
  onCreateWork() {
    wx.switchTab({
      url: '/pages/create/create'
    })
  },

  // 作品详情
  onWorkDetail(e) {
    const id = e.currentTarget.dataset.id
    wx.navigateTo({
      url: `/pages/detail/detail?id=${id}`
    })
  },

  // 设置
  onSettings() {
    wx.showToast({
      title: '功能开发中',
      icon: 'none'
    })
  },

  // 关于
  onAbout() {
    wx.showModal({
      title: '关于影伴',
      content: '影伴 - AI作品分享平台\n让每个创意都能被发现',
      showCancel: false
    })
  },

  // 意见反馈
  onFeedback() {
    wx.showToast({
      title: '功能开发中',
      icon: 'none'
    })
  }
})
