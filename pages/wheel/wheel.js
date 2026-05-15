Page({
  data: {
    isSpinning: false,
    rotation: 0,
    result: null,
    showResult: false,
    prizes: [
      { id: '1', name: '一等奖', color: '#FFD700', probability: 5 },
      { id: '2', name: '二等奖', color: '#C0C0C0', probability: 10 },
      { id: '3', name: '三等奖', color: '#CD7F32', probability: 15 },
      { id: '4', name: '四等奖', color: '#4CAF50', probability: 25 },
      { id: '5', name: '谢谢参与', color: '#9E9E9E', probability: 45 },
    ]
  },

  onLoad: function () {
    const prizes = this.data.prizes.map(p => ({
      ...p,
      probText: (p.probability).toFixed(1) + '%'
    }))
    this.setData({ prizes })
  },

  spinWheel: function () {
    if (this.data.isSpinning) return

    this.setData({ isSpinning: true, showResult: false, result: null })

    const totalWeight = this.data.prizes.reduce((sum, p) => sum + p.probability, 0)
    const random = Math.random() * totalWeight
    let cumulative = 0
    let selectedPrize = this.data.prizes[0]

    for (const prize of this.data.prizes) {
      cumulative += prize.probability
      if (random <= cumulative) {
        selectedPrize = prize
        break
      }
    }

    const prizeIndex = this.data.prizes.findIndex(p => p.id === selectedPrize.id)
    const anglePerPrize = 360 / this.data.prizes.length
    const targetRotation = (prizeIndex * anglePerPrize) + 180 + (360 * 10)

    this.setData({ rotation: targetRotation })

    setTimeout(() => {
      this.setData({ isSpinning: false, result: selectedPrize })
      setTimeout(() => {
        this.setData({ showResult: true })
      }, 100)
    }, 4000)
  },

  resetWheel: function () {
    this.setData({ rotation: 0, result: null, showResult: false })
  },

  goBack: function () {
    wx.navigateBack({
      delta: 1
    })
  }
})
