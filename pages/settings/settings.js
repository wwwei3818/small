Page({
  data: {
    version: '1.0.0',
    settings: [
      {
        id: 'about',
        icon: 'ℹ️',
        title: '关于我们',
        desc: '了解更多'
      },
      {
        id: 'feedback',
        icon: '💬',
        title: '意见反馈',
        desc: '帮助我们改进'
      },
      {
        id: 'privacy',
        icon: '🔒',
        title: '隐私政策',
        desc: '保护您的隐私'
      },
      {
        id: 'terms',
        icon: '📋',
        title: '服务条款',
        desc: '使用协议'
      }
    ]
  },

  onLoad: function () {
    console.log('设置页面加载完成')
  },

  handleSetting: function (e) {
    const id = e.currentTarget.dataset.id
    switch (id) {
      case 'about':
        wx.showModal({
          title: '关于我们',
          content: `工具助手 v${this.data.version}\n\n一款实用的工具类小程序，提供计算器、待办清单、日程管理等功能。`,
          showCancel: false
        })
        break
      case 'feedback':
        wx.showModal({
          title: '意见反馈',
          content: '感谢您的反馈！如有任何问题或建议，请发送邮件至 3258215227@qq.com',
          showCancel: false
        })
        break
      case 'privacy':
        wx.showModal({
          title: '隐私政策',
          content: '我们重视您的隐私，不会收集或分享您的个人信息。所有数据仅存储在您的设备上。',
          showCancel: false
        })
        break
      case 'terms':
        wx.showModal({
          title: '服务条款',
          content: '使用本小程序即表示您同意遵守我们的服务条款。请合理使用本工具。',
          showCancel: false
        })
        break
    }
  },

  clearData: function () {
    wx.showModal({
      title: '清除数据',
      content: '确定要清除所有本地数据吗？此操作不可恢复。',
      success: (res) => {
        if (res.confirm) {
          try {
            wx.clearStorageSync()
            wx.showToast({ title: '清除成功', icon: 'success' })
          } catch (e) {
            console.error('清除数据失败:', e)
            wx.showToast({ title: '清除失败', icon: 'none' })
          }
        }
      }
    })
  }
})
