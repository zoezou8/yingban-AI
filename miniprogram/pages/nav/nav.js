// nav.js
Page({
  data: {},

  onNavigate(e) {
    const path = e.currentTarget.dataset.path
    wx.navigateTo({
      url: `/${path}`,
      fail() {
        wx.switchTab({
          url: `/${path}`,
          fail() {
            wx.showToast({
              title: '页面跳转失败',
              icon: 'none'
            })
          }
        })
      }
    })
  }
})
