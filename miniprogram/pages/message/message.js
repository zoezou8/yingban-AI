// message.js - 消息页面逻辑
Page({
  data: {
    messages: [
      {
        id: 1,
        type: 'like',
        username: 'Jenny Murtaugh',
        avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200',
        time: '1分钟前',
        workTitle: '蒙德里安的面具',
        workThumb: 'https://images.unsplash.com/photo-1549490349-8643362247b5?w=200'
      },
      {
        id: 2,
        type: 'like',
        username: 'Maria Trofimova',
        avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=200',
        time: '30分钟前',
        workTitle: '蒙德里安的面具',
        workThumb: 'https://images.unsplash.com/photo-1549490349-8643362247b5?w=200'
      },
      {
        id: 3,
        type: 'follow',
        username: 'Tamaki Ryushi',
        avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=200',
        time: '5小时前',
        workTitle: '',
        workThumb: ''
      },
      {
        id: 4,
        type: 'like',
        username: 'Phet Putrie',
        avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200',
        time: '3天前',
        workTitle: '带珍珠项链的酷女孩',
        workThumb: 'https://images.unsplash.com/photo-1579783902614-a3fb3927b6a5?w=200'
      },
      {
        id: 5,
        type: 'follow',
        username: 'Wilhelm Dowall',
        avatar: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?w=200',
        time: '7月23日',
        workTitle: '',
        workThumb: ''
      },
      {
        id: 6,
        type: 'follow',
        username: '东东大王',
        avatar: 'https://images.unsplash.com/photo-1527980965255-d3b416303d12?w=200',
        time: '7月23日',
        workTitle: '',
        workThumb: ''
      },
      {
        id: 7,
        type: 'follow',
        username: '莫叫姐姐',
        avatar: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=200',
        time: '7月23日',
        workTitle: '',
        workThumb: ''
      },
      {
        id: 8,
        type: 'like',
        username: '别笑 ~',
        avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=200',
        time: '3天前',
        workTitle: '带珍珠项链的酷女孩',
        workThumb: 'https://images.unsplash.com/photo-1579783902614-a3fb3927b6a5?w=200'
      }
    ]
  },

  onLoad() {
    // 加载消息数据
    this.loadMessages()
  },

  // 加载消息列表
  loadMessages() {
    // 这里可以调用云函数获取真实消息数据
    // wx.cloud.callFunction({
    //   name: 'get-messages',
    //   success: (res) => {
    //     this.setData({ messages: res.result.data })
    //   }
    // })
  },

  // 点击消息项
  onMessageTap(e) {
    const id = e.currentTarget.dataset.id
    const message = this.data.messages.find(m => m.id === id)
    
    if (message.type === 'like') {
      // 跳转到作品详情
      wx.navigateTo({
        url: '/pages/detail/detail?id=' + message.id
      })
    } else if (message.type === 'follow') {
      // 跳转到用户主页
      wx.showToast({
        title: '查看用户主页',
        icon: 'none'
      })
    }
  },

  // 切换 Tab
  switchTab(e) {
    const page = e.currentTarget.dataset.page
    const urlMap = {
      'index': '/pages/index/index',
      'create': '/pages/create/create',
      'profile': '/pages/profile/profile'
    }
    
    if (urlMap[page]) {
      wx.switchTab({
        url: urlMap[page],
        fail: () => {
          wx.navigateTo({ url: urlMap[page] })
        }
      })
    }
  },

  // 中间发布按钮
  onPublish() {
    wx.navigateTo({
      url: '/pages/publish/publish'
    })
  }
})
