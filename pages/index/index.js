Page({
  data: {
    features: [
      {
        id: 'dice',
        title: '摇骰子',
        desc: '测试你的运气',
        icon: '🎲',
        color: '#f59e0b'
      },
      {
        id: 'wheel',
        title: '幸运转盘',
        desc: '转动赢大奖',
        icon: '🎰',
        color: '#8b5cf6'
      },
      {
        id: 'number',
        title: '幸运数',
        desc: '生成随机数',
        icon: '🔢',
        color: '#06b6d4'
      },
      {
        id: 'calculator',
        title: '计算器',
        desc: '实用计算工具',
        icon: '🧮',
        color: '#10b981'
      },
      {
        id: 'todo',
        title: '待办清单',
        desc: '管理日常任务',
        icon: '✅',
        color: '#ef4444'
      },
      {
        id: 'schedule',
        title: '课程表',
        desc: '管理你的课程安排',
        icon: '📅',
        color: '#3b82f6'
      },
      {
        id: 'anniversary',
        title: '纪念日',
        desc: '重要日子倒计时',
        icon: '🎉',
        color: '#f43f5e'
      }
    ]
  },

  onLoad: function () {
    console.log('首页加载完成')
  },

  goToFeature: function (e) {
    const id = e.currentTarget.dataset.id
    switch (id) {
      case 'dice':
        wx.navigateTo({ url: '/pages/dice/dice' })
        break
      case 'wheel':
        wx.navigateTo({ url: '/pages/wheel/wheel' })
        break
      case 'number':
        wx.navigateTo({ url: '/pages/number/number' })
        break
      case 'calculator':
        wx.switchTab({ url: '/pages/calculator/calculator' })
        break
      case 'todo':
        wx.switchTab({ url: '/pages/todo/todo' })
        break
      case 'schedule':
        wx.switchTab({ url: '/pages/schedule/schedule' })
        break
      case 'anniversary':
        wx.navigateTo({ url: '/pages/anniversary/anniversary' })
        break
    }
  }
})
