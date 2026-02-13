// detail.js
const app = getApp()

Page({
  data: {
    workId: '',
    work: {},
    comments: [],
    commentText: '',
    isLiked: false,
    isCollected: false,
    isFollowing: false
  },

  onLoad(options) {
    if (options.id) {
      this.setData({ workId: options.id })
      this.loadWorkDetail()
      this.loadComments()
    }
  },

  // 加载作品详情
  loadWorkDetail() {
    wx.cloud.callFunction({
      name: 'work-detail',
      data: { workId: this.data.workId }
    }).then(res => {
      const work = res.result.data || {}
      this.setData({ work })
    }).catch(err => {
      console.error('加载作品详情失败:', err)
      // 临时使用模拟数据
      this.loadMockWork()
    })
  },

  // 模拟数据
  loadMockWork() {
    const mockWork = {
      _id: '1',
      title: '梦境',
      imageUrl: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=800',
      description: '一幅超现实主义画作，描绘了梦境中的奇幻世界。色彩斑斓，充满了想象力和创意。',
      category: 'abstract',
      categoryName: '抽象',
      tags: ['超现实', '梦境', '创意', '艺术'],
      authorAvatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=200',
      authorName: '艺术家A',
      publishTime: '2小时前',
      likes: 128,
      comments: 32,
      shares: 15
    }
    this.setData({ work: mockWork })
  },

  // 加载评论
  loadComments() {
    wx.cloud.callFunction({
      name: 'comment-list',
      data: { workId: this.data.workId }
    }).then(res => {
      const comments = res.result.data || []
      this.setData({ comments })
    }).catch(err => {
      console.error('加载评论失败:', err)
    })
  },

  // 作者详情
  onAuthorDetail() {
    wx.showToast({
      title: '功能开发中',
      icon: 'none'
    })
  },

  // 关注/取消关注
  onFollow() {
    wx.cloud.callFunction({
      name: 'follow-toggle',
      data: { targetUserId: this.data.work.authorId }
    }).then(res => {
      const isFollowing = !this.data.isFollowing
      this.setData({ isFollowing })
      wx.showToast({
        title: isFollowing ? '关注成功' : '已取消关注',
        icon: 'success'
      })
    }).catch(err => {
      console.error('关注操作失败:', err)
    })
  },

  // 点赞
  onLike() {
    wx.cloud.callFunction({
      name: 'like-toggle',
      data: { workId: this.data.workId }
    }).then(res => {
      const isLiked = !this.data.isLiked
      const likes = this.data.work.likes || 0
      this.setData({
        isLiked,
        'work.likes': isLiked ? likes + 1 : likes - 1
      })
    }).catch(err => {
      console.error('点赞失败:', err)
    })
  },

  // 收藏
  onCollect() {
    const isCollected = !this.data.isCollected
    this.setData({ isCollected })
    wx.showToast({
      title: isCollected ? '已收藏' : '已取消收藏',
      icon: 'success'
    })
  },

  // 评论输入
  onCommentInput(e) {
    this.setData({ commentText: e.detail.value })
  },

  // 提交评论
  onSubmitComment() {
    if (!this.data.commentText.trim()) {
      wx.showToast({
        title: '请输入评论内容',
        icon: 'none'
      })
      return
    }

    wx.cloud.callFunction({
      name: 'comment-add',
      data: {
        workId: this.data.workId,
        content: this.data.commentText
      }
    }).then(res => {
      this.setData({ commentText: '' })
      this.loadComments()
      wx.showToast({
        title: '评论成功',
        icon: 'success'
      })
    }).catch(err => {
      console.error('评论失败:', err)
      wx.showToast({
        title: '评论失败',
        icon: 'none'
      })
    })
  },

  // 标签搜索
  onTagSearch(e) {
    const tag = e.currentTarget.dataset.tag
    wx.navigateTo({
      url: `/pages/discover/discover?tag=${encodeURIComponent(tag)}`
    })
  },

  // 分享
  onShareAppMessage() {
    return {
      title: this.data.work.title,
      path: `/pages/detail/detail?id=${this.data.workId}`,
      imageUrl: this.data.work.imageUrl
    }
  }
})
