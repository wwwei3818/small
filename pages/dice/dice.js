Page({
  data: {
    diceCount: 2,
    diceCounts: [1, 2, 3, 4, 5, 6],
    diceResults: [],
    isRolling: false,
    total: 0
  },

  onLoad: function () {
    console.log('摇骰子页面加载完成')
  },

  setDiceCount: function (e) {
    const count = parseInt(e.currentTarget.dataset.count)
    this.setData({ diceCount: count })
  },

  rollDice: function () {
    if (this.data.isRolling) return

    this.setData({ isRolling: true, total: 0 })
    
    const results = []
    for (let i = 0; i < this.data.diceCount; i++) {
      results.push({ id: i, value: 1, isAnimating: true })
    }
    this.setData({ diceResults: results })

    results.forEach((_, index) => {
      const delay = index * 150
      setTimeout(() => {
        const randomValue = Math.floor(Math.random() * 6) + 1
        this.setData({
          diceResults: this.data.diceResults.map((d, i) => 
            i === index ? { ...d, value: randomValue, isAnimating: false } : d
          )
        })
      }, delay + 800)
    })

    setTimeout(() => {
      const sum = this.data.diceResults.reduce((acc, d) => acc + d.value, 0)
      this.setData({ isRolling: false, total: sum })
    }, this.data.diceCount * 150 + 1200)
  },

  clearResults: function () {
    this.setData({ diceResults: [], total: 0 })
  },

  goBack: function () {
    wx.navigateBack({
      delta: 1
    })
  }
})
