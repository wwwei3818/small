const storage = require('../../utils/storage')

Page({
  data: {
    anniversaries: [],
    showAddModal: false,
    newAnniversary: {
      title: '',
      date: '',
      type: 'birthday'
    },
    typeOptions: [
      { value: 'birthday', label: '生日' },
      { value: 'wedding', label: '纪念日' },
      { value: 'other', label: '其他' }
    ]
  },

  onLoad: function () {
    this.loadAnniversaries()
  },

  onShow: function () {
    this.loadAnniversaries()
  },

  loadAnniversaries: function () {
    const anniversaries = storage.get('anniversaries', [])
    const processed = this._processAnniversaries(anniversaries)
    this.setData({ anniversaries: processed })
  },

  saveAnniversaries: function (raw) {
    storage.set('anniversaries', raw || this.data.anniversaries)
  },

  _processAnniversaries: function (list) {
    const today = new Date()
    today.setHours(0, 0, 0, 0)

    return list.map(item => {
      const targetDate = new Date(item.date)
      const thisYear = new Date(today.getFullYear(), targetDate.getMonth(), targetDate.getDate())
      const nextYear = new Date(today.getFullYear() + 1, targetDate.getMonth(), targetDate.getDate())

      const target = thisYear >= today ? thisYear : nextYear
      const diff = target.getTime() - today.getTime()
      const days = Math.ceil(diff / (1000 * 60 * 60 * 24))

      let daysText
      if (days === 0) daysText = '今天'
      else if (days === 1) daysText = '明天'
      else daysText = days + '天后'

      return { ...item, days, daysText }
    }).sort((a, b) => a.days - b.days)
  },

  handleInput: function (e) {
    const field = e.currentTarget.dataset.field
    const value = e.detail.value
    this.setData({
      [`newAnniversary.${field}`]: value
    })
  },

  onDateChange: function (e) {
    this.setData({ 'newAnniversary.date': e.detail.value })
  },

  selectType: function (e) {
    const type = e.currentTarget.dataset.value
    this.setData({ 'newAnniversary.type': type })
  },

  addAnniversary: function () {
    const { newAnniversary, anniversaries } = this.data
    if (!newAnniversary.title.trim()) {
      wx.showToast({ title: '请输入名称', icon: 'none' })
      return
    }
    if (!newAnniversary.date) {
      wx.showToast({ title: '请选择日期', icon: 'none' })
      return
    }

    const anniversary = {
      id: storage.generateId(),
      ...newAnniversary,
      createdAt: new Date().toLocaleString('zh-CN')
    }

    const raw = storage.get('anniversaries', [])
    raw.push(anniversary)
    storage.set('anniversaries', raw)

    const processed = this._processAnniversaries(raw)
    this.setData({
      anniversaries: processed,
      showAddModal: false,
      newAnniversary: {
        title: '',
        date: '',
        type: 'birthday'
      }
    })
    wx.showToast({ title: '添加成功', icon: 'success' })
  },

  deleteAnniversary: function (e) {
    const id = e.currentTarget.dataset.id

    wx.showModal({
      title: '确认删除',
      content: '确定要删除这个纪念日吗？',
      success: (res) => {
        if (res.confirm) {
          const raw = storage.get('anniversaries', []).filter(a => a.id !== id)
          storage.set('anniversaries', raw)
          const processed = this._processAnniversaries(raw)
          this.setData({ anniversaries: processed })
          wx.showToast({ title: '删除成功', icon: 'success' })
        }
      }
    })
  },

  openAddModal: function () {
    this.setData({ showAddModal: true })
  },

  closeAddModal: function () {
    this.setData({
      showAddModal: false,
      newAnniversary: {
        title: '',
        date: '',
        type: 'birthday'
      }
    })
  }
})
