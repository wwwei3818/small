Component({
  data: {
    selected: 0,
    color: '#8e8e93',
    selectedColor: '#6366f1',
    list: [
      { pagePath: '/pages/index/index', text: '首页', icon: '🏠' },
      { pagePath: '/pages/todo/todo', text: '待办', icon: '📝' },
      { pagePath: '/pages/calculator/calculator', text: '工具', icon: '🧮' },
      { pagePath: '/pages/schedule/schedule', text: '课程', icon: '📅' },
      { pagePath: '/pages/settings/settings', text: '设置', icon: '⚙️' }
    ]
  },
  methods: {
    switchTab(e) {
      const data = e.currentTarget.dataset
      const url = data.path
      wx.switchTab({ url })
    }
  }
})
