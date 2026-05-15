Page({
  data: {
    selectedRange: { label: '1-100', min: 1, max: 100 },
    rangeOptions: [
      { label: '1-100', min: 1, max: 100 },
      { label: '1-500', min: 1, max: 500 },
      { label: '1-1000', min: 1, max: 1000 },
      { label: '1-10000', min: 1, max: 10000 },
    ],
    customMin: '1',
    customMax: '100',
    useCustomRange: false,
    result: null,
    resultRange: '',
    isGenerating: false,
    history: []
  },

  onLoad: function () {
    console.log('幸运数页面加载完成')
  },

  setRange: function (e) {
    const index = parseInt(e.currentTarget.dataset.index)
    const range = this.data.rangeOptions[index]
    this.setData({ selectedRange: range, useCustomRange: false })
  },

  toggleCustomRange: function () {
    this.setData({ useCustomRange: !this.data.useCustomRange })
  },

  handleInput: function (e) {
    const field = e.currentTarget.dataset.field
    this.setData({ [`${field}`]: e.detail.value })
  },

  generateNumber: function () {
    if (this.data.isGenerating) return

    this.setData({ isGenerating: true })

    const min = this.data.useCustomRange ? parseInt(this.data.customMin) || 1 : this.data.selectedRange.min
    const max = this.data.useCustomRange ? parseInt(this.data.customMax) || 100 : this.data.selectedRange.max

    if (min >= max) {
      wx.showToast({ title: '最小值必须小于最大值', icon: 'none' })
      this.setData({ isGenerating: false })
      return
    }

    let counter = 0
    const maxIterations = 20

    const interval = setInterval(() => {
      const randomNum = Math.floor(Math.random() * (max - min + 1)) + min
      this.setData({ result: randomNum })
      counter++

      if (counter >= maxIterations) {
        clearInterval(interval)
        const finalNumber = Math.floor(Math.random() * (max - min + 1)) + min
        this.setData({ result: finalNumber, isGenerating: false })

        const newHistory = {
          id: Date.now(),
          number: finalNumber,
          range: `${min}-${max}`,
          time: new Date().toLocaleTimeString('zh-CN')
        }
        const resultRange = this.data.useCustomRange
          ? this.data.customMin + '-' + this.data.customMax
          : this.data.selectedRange.label
        this.setData({ history: [newHistory, ...this.data.history].slice(0, 10), resultRange })
      }
    }, 50)
  },

  clearHistory: function () {
    this.setData({ history: [] })
  },

  goBack: function () {
    wx.navigateBack({
      delta: 1
    })
  }
})
