Page({
  data: {
    display: '0',
    expression: '',
    history: '',
    historyList: [],
    showHistory: false,
    showSci: false,
    waitingForOperand: false,
    isResult: false,
    isDeg: true,
    viewMode: 'tools',
    activeTool: '',
    toolResult: '',
    toolResultDesc: '',
    tools: [
      { id: 'calc', name: '计算器', icon: '🧮', desc: '基础/科学计算', color: '#7eb8da' },
      { id: 'exchange', name: '汇率转换', icon: '💱', desc: '多币种实时转换', color: '#81b29a' },
      { id: 'length', name: '长度转换', icon: '📏', desc: '米/千米/英里等', color: '#e07a5f' },
      { id: 'weight', name: '重量转换', icon: '⚖️', desc: '千克/磅/盎司等', color: '#f2cc8f' },
      { id: 'area', name: '面积转换', icon: '📐', desc: '平方米/亩/公顷等', color: '#3d405b' },
      { id: 'tax', name: '个税计算', icon: '💰', desc: '工资个税速算', color: '#e07a5f' },
      { id: 'mortgage', name: '房贷计算', icon: '🏠', desc: '等额本息/本金', color: '#f2cc8f' },
      { id: 'relation', name: '称呼计算', icon: '👨‍👩‍👧', desc: '亲戚关系查询', color: '#7eb8da' },
      { id: 'uppercase', name: '大写数字', icon: '🔠', desc: '金额大写转换', color: '#81b29a' },
      { id: 'time', name: '时间转换', icon: '⏰', desc: '时/分/秒/天转换', color: '#3d405b' },
      { id: 'volume', name: '体积转换', icon: '🧪', desc: '升/毫升/加仑等', color: '#81b29a' },
      { id: 'base', name: '进制转换', icon: '🔢', desc: '二/八/十/十六进制', color: '#81b29a' },
      { id: 'temperature', name: '温度转换', icon: '🌡️', desc: '摄氏/华氏/开尔文', color: '#e07a5f' },
      { id: 'speed', name: '速度转换', icon: '⚡', desc: 'm/s/km/h/mph', color: '#7eb8da' },
      { id: 'bmi', name: 'BMI计算', icon: '💪', desc: '体重指数评估', color: '#e07a5f' }
    ],
    currencies: [
      { code: 'CNY', name: '人民币 ¥', rate: 1 },
      { code: 'USD', name: '美元 $', rate: 7.24 },
      { code: 'EUR', name: '欧元 €', rate: 7.87 },
      { code: 'GBP', name: '英镑 £', rate: 9.15 },
      { code: 'JPY', name: '日元 ¥', rate: 0.0483 },
      { code: 'KRW', name: '韩元 ₩', rate: 0.00527 },
      { code: 'HKD', name: '港币 HK$', rate: 0.928 },
      { code: 'TWD', name: '新台币 NT$', rate: 0.224 },
      { code: 'SGD', name: '新加坡元 S$', rate: 5.38 },
      { code: 'AUD', name: '澳元 A$', rate: 4.72 },
      { code: 'CAD', name: '加元 C$', rate: 5.28 },
      { code: 'THB', name: '泰铢 ฿', rate: 0.207 },
      { code: 'MYR', name: '林吉特 RM', rate: 1.54 }
    ],
    exchangeFromIdx: 0, exchangeToIdx: 1, exchangeInput: '',
    lengthUnits: [
      { name: '毫米 mm', ratio: 0.001 }, { name: '厘米 cm', ratio: 0.01 },
      { name: '米 m', ratio: 1 }, { name: '千米 km', ratio: 1000 },
      { name: '英寸 in', ratio: 0.0254 }, { name: '英尺 ft', ratio: 0.3048 },
      { name: '码 yd', ratio: 0.9144 }, { name: '英里 mi', ratio: 1609.344 },
      { name: '里', ratio: 500 }, { name: '丈', ratio: 3.3333 },
      { name: '尺', ratio: 0.3333 }, { name: '寸', ratio: 0.03333 },
      { name: '海里 nmi', ratio: 1852 }
    ],
    lengthFromIdx: 2, lengthToIdx: 3, lengthInput: '',
    weightUnits: [
      { name: '毫克 mg', ratio: 0.000001 }, { name: '克 g', ratio: 0.001 },
      { name: '千克 kg', ratio: 1 }, { name: '吨 t', ratio: 1000 },
      { name: '斤', ratio: 0.5 }, { name: '两', ratio: 0.05 },
      { name: '盎司 oz', ratio: 0.02835 }, { name: '磅 lb', ratio: 0.4536 },
      { name: '英石 st', ratio: 6.3503 }
    ],
    weightFromIdx: 2, weightToIdx: 4, weightInput: '',
    areaUnits: [
      { name: '平方毫米', ratio: 0.000001 }, { name: '平方厘米', ratio: 0.0001 },
      { name: '平方米', ratio: 1 }, { name: '公顷', ratio: 10000 },
      { name: '平方千米', ratio: 1000000 }, { name: '亩', ratio: 666.667 },
      { name: '平方英尺', ratio: 0.0929 }, { name: '平方码', ratio: 0.8361 },
      { name: '英亩', ratio: 4046.86 }, { name: '平方英里', ratio: 2589988 },
      { name: '坪', ratio: 3.3058 }
    ],
    areaFromIdx: 2, areaToIdx: 5, areaInput: '',
    volumeUnits: [
      { name: '毫升 mL', ratio: 0.001 }, { name: '厘升 cL', ratio: 0.01 },
      { name: '升 L', ratio: 1 }, { name: '立方米', ratio: 1000 },
      { name: '美制加仑', ratio: 3.7854 }, { name: '英制加仑', ratio: 4.5461 },
      { name: '夸脱', ratio: 0.9464 }, { name: '品脱', ratio: 0.4732 },
      { name: '液盎司', ratio: 0.02957 }, { name: '杯', ratio: 0.2366 },
      { name: '汤匙', ratio: 0.01479 }, { name: '茶匙', ratio: 0.00493 }
    ],
    volumeFromIdx: 2, volumeToIdx: 0, volumeInput: '',
    tempUnits: [
      { name: '摄氏度 °C' }, { name: '华氏度 °F' }, { name: '开尔文 K' }
    ],
    tempFromIdx: 0, tempToIdx: 1, tempInput: '',
    speedUnits: [
      { name: '米/秒 m/s', ratio: 1 }, { name: '千米/时 km/h', ratio: 0.27778 },
      { name: '英里/时 mph', ratio: 0.44704 }, { name: '节 kn', ratio: 0.51444 },
      { name: '马赫', ratio: 340.3 }, { name: '光速 c', ratio: 299792458 }
    ],
    speedFromIdx: 0, speedToIdx: 1, speedInput: '',
    timeUnits: [
      { name: '毫秒 ms', ratio: 0.001 }, { name: '秒 s', ratio: 1 },
      { name: '分钟 min', ratio: 60 }, { name: '小时 h', ratio: 3600 },
      { name: '天 d', ratio: 86400 }, { name: '周', ratio: 604800 },
      { name: '月(30天)', ratio: 2592000 }, { name: '年(365天)', ratio: 31536000 }
    ],
    timeFromIdx: 0, timeToIdx: 1, timeInput: '',
    baseInput: '', baseBin: '', baseOct: '', baseDec: '', baseHex: '',
    taxIncome: '', taxInsurance: '', taxSpecial: '', taxBreakdown: [],
    mortgageAmount: '', mortgageYears: '', mortgageRate: '',
    mortgageMethod: 'equal_payment', mortgageSchedule: [],
    relationInput: '',
    uppercaseInput: '',
    bmiHeight: '', bmiWeight: '', bmiResult: '',
    bmiLevel: '', bmiAdvice: '', bmiColor: '', bmiPosition: 0
  },

  onShow() {
    if (typeof this.getTabBar === 'function') {
      this.getTabBar().setData({ selected: 2 })
    }
  },

  openTool(e) {
    const id = e.currentTarget.dataset.id
    if (id === 'calc') {
      this.setData({ viewMode: 'calc', activeTool: '', toolResult: '', toolResultDesc: '' })
    } else {
      this.setData({ viewMode: 'tool', activeTool: id, toolResult: '', toolResultDesc: '' })
    }
  },

  backToTools() {
    this.setData({ viewMode: 'tools', activeTool: '', showHistory: false, showSci: false, toolResult: '', toolResultDesc: '' })
  },

  inputNumber(e) {
    const num = e.currentTarget.dataset.num
    let { display, waitingForOperand, isResult } = this.data
    if (isResult) {
      this.setData({ display: num, expression: '', isResult: false, waitingForOperand: false })
      return
    }
    if (waitingForOperand) {
      this.setData({ display: num, waitingForOperand: false })
      return
    }
    if (display === '0' && num !== '.') {
      this.setData({ display: num })
    } else {
      this.setData({ display: display + num })
    }
  },

  inputDot() {
    let { display, waitingForOperand, isResult } = this.data
    if (isResult) {
      this.setData({ display: '0.', expression: '', isResult: false, waitingForOperand: false })
      return
    }
    if (waitingForOperand) {
      this.setData({ display: '0.', waitingForOperand: false })
      return
    }
    if (!display.includes('.')) {
      this.setData({ display: display + '.' })
    }
  },

  inputOperator(e) {
    const op = e.currentTarget.dataset.op
    let { display, expression, waitingForOperand, isResult } = this.data
    if (isResult) {
      this.setData({ expression: display + ' ' + op + ' ', isResult: false, waitingForOperand: true })
      return
    }
    if (waitingForOperand) {
      this.setData({ expression: expression.replace(/\s[+\-×÷]\s$/, '') + ' ' + op + ' ' })
      return
    }
    this.setData({ expression: expression + display + ' ' + op + ' ', waitingForOperand: true })
  },

  inputPercent() {
    let { display } = this.data
    const num = parseFloat(display)
    if (isNaN(num)) return
    this.setData({ display: this._formatResult(num / 100), isResult: true })
  },

  calculate() {
    let { display, expression, isResult, historyList } = this.data
    if (isResult) return
    const fullExpr = expression + display
    if (!expression) return
    const result = this._evaluate(fullExpr)
    const resultStr = this._formatResult(result)
    const newHistory = [{ expr: fullExpr, result: resultStr }, ...historyList].slice(0, 20)
    this.setData({
      display: resultStr, history: fullExpr + ' =',
      historyList: newHistory, isResult: true, waitingForOperand: false
    })
  },

  clearHistory() { this.setData({ historyList: [] }) },
  toggleHistory() { this.setData({ showHistory: !this.data.showHistory }) },
  toggleSci() { this.setData({ showSci: !this.data.showSci }) },
  toggleDeg() { this.setData({ isDeg: !this.data.isDeg }) },

  inputSci(e) {
    const fn = e.currentTarget.dataset.fn
    let { display, isDeg } = this.data
    let num = parseFloat(display)
    let result
    const toRad = (d) => d * Math.PI / 180
    const toDeg = (r) => r * 180 / Math.PI
    switch (fn) {
      case 'sin': result = Math.sin(isDeg ? toRad(num) : num); break
      case 'cos': result = Math.cos(isDeg ? toRad(num) : num); break
      case 'tan': result = Math.tan(isDeg ? toRad(num) : num); break
      case 'asin':
        if (num < -1 || num > 1) { this.setData({ display: 'Error' }); return }
        result = isDeg ? toDeg(Math.asin(num)) : Math.asin(num); break
      case 'acos':
        if (num < -1 || num > 1) { this.setData({ display: 'Error' }); return }
        result = isDeg ? toDeg(Math.acos(num)) : Math.acos(num); break
      case 'atan': result = isDeg ? toDeg(Math.atan(num)) : Math.atan(num); break
      case 'ln':
        if (num <= 0) { this.setData({ display: 'Error' }); return }
        result = Math.log(num); break
      case 'log':
        if (num <= 0) { this.setData({ display: 'Error' }); return }
        result = Math.log10(num); break
      case 'sqrt':
        if (num < 0) { this.setData({ display: 'Error' }); return }
        result = Math.sqrt(num); break
      case 'cbrt': result = Math.cbrt(num); break
      case 'pow2': result = num * num; break
      case 'pow3': result = num * num * num; break
      case 'powY':
        this.setData({ expression: display + ' ^ ', waitingForOperand: true, isResult: false })
        return
      case 'inv':
        if (num === 0) { this.setData({ display: 'Error' }); return }
        result = 1 / num; break
      case 'fact':
        if (num < 0 || num > 170 || !Number.isInteger(num)) { this.setData({ display: 'Error' }); return }
        result = this._factorial(num); break
      case 'exp': result = Math.exp(num); break
      default: return
    }
    this.setData({ display: this._formatResult(result), isResult: true, waitingForOperand: false })
  },

  inputConstant(e) {
    const c = e.currentTarget.dataset.const
    const val = c === 'pi' ? Math.PI : Math.E
    this.setData({ display: this._formatResult(val), isResult: false, waitingForOperand: false })
  },

  inputParen(e) {
    const type = e.currentTarget.dataset.type
    let { display, waitingForOperand } = this.data
    if (type === '(') {
      if (waitingForOperand || display === '0') {
        this.setData({ display: '(', waitingForOperand: false })
      } else {
        this.setData({ display: display + '(' })
      }
    } else {
      this.setData({ display: display + ')' })
    }
  },

  _evaluate(expr) {
    try {
      let sanitized = expr.replace(/×/g, '*').replace(/÷/g, '/').replace(/\^/g, '**').replace(/\s+/g, ' ').trim()
      const tokens = sanitized.split(' ')
      if (tokens.length < 3) return parseFloat(tokens[0]) || 0
      const values = []
      const ops = []
      for (let i = 0; i < tokens.length; i++) {
        if (i % 2 === 0) values.push(parseFloat(tokens[i]))
        else ops.push(tokens[i])
      }
      let i = 0
      while (i < ops.length) {
        if (ops[i] === '*' || ops[i] === '/' || ops[i] === '**') {
          const left = values[i], right = values[i + 1]
          if (ops[i] === '/' && right === 0) return 'Error'
          if (ops[i] === '**') values[i] = Math.pow(left, right)
          else if (ops[i] === '*') values[i] = left * right
          else values[i] = left / right
          values.splice(i + 1, 1)
          ops.splice(i, 1)
        } else { i++ }
      }
      let result = values[0]
      for (let j = 0; j < ops.length; j++) {
        if (ops[j] === '+') result += values[j + 1]
        else if (ops[j] === '-') result -= values[j + 1]
      }
      return isNaN(result) ? 0 : result
    } catch (e) { return 'Error' }
  },

  _formatResult(num) {
    if (typeof num === 'string') return num
    if (!isFinite(num)) return 'Error'
    if (Number.isInteger(num)) {
      if (Math.abs(num) > 999999999999) return num.toExponential(6)
      return num.toString()
    }
    const str = parseFloat(num.toPrecision(12)).toString()
    if (str.length > 15) return num.toExponential(6)
    return str
  },

  _factorial(n) {
    if (n === 0 || n === 1) return 1
    let result = 1
    for (let i = 2; i <= n; i++) result *= i
    return result
  },

  _onUnitInput(prefix, e) { this.setData({ [prefix + 'Input']: e.detail.value }) },
  _onPickerChange(field, e) { this.setData({ [field]: parseInt(e.detail.value) }) },
  _swapUnits(prefix) {
    const from = this.data[prefix + 'FromIdx']
    const to = this.data[prefix + 'ToIdx']
    this.setData({ [prefix + 'FromIdx']: to, [prefix + 'ToIdx']: from })
    if (this.data[prefix + 'Input']) this._autoCalcUnit(prefix)
  },
  _autoCalcUnit(prefix) {
    const units = this.data[prefix + 'Units']
    const input = parseFloat(this.data[prefix + 'Input'])
    if (isNaN(input) || !units) return
    const fromRatio = units[this.data[prefix + 'FromIdx']].ratio
    const toRatio = units[this.data[prefix + 'ToIdx']].ratio
    const result = input * fromRatio / toRatio
    const resultStr = Math.abs(result) < 0.0001 ? result.toExponential(4)
      : Math.abs(result) > 999999 ? result.toExponential(4)
      : parseFloat(result.toPrecision(10)).toString()
    this.setData({
      toolResult: resultStr,
      toolResultDesc: input + ' ' + units[this.data[prefix + 'FromIdx']].name + ' = ' + resultStr + ' ' + units[this.data[prefix + 'ToIdx']].name
    })
  },

  onExchangeInput(e) { this.setData({ exchangeInput: e.detail.value }) },
  onExchangeFromChange(e) { this.setData({ exchangeFromIdx: parseInt(e.detail.value) }) },
  onExchangeToChange(e) { this.setData({ exchangeToIdx: parseInt(e.detail.value) }) },
  swapExchange() {
    this.setData({ exchangeFromIdx: this.data.exchangeToIdx, exchangeToIdx: this.data.exchangeFromIdx })
    if (this.data.exchangeInput) this.calcExchange()
  },
  calcExchange() {
    const { exchangeInput, currencies, exchangeFromIdx, exchangeToIdx } = this.data
    const amount = parseFloat(exchangeInput)
    if (isNaN(amount) || amount <= 0) { wx.showToast({ title: '请输入有效金额', icon: 'none' }); return }
    const from = currencies[exchangeFromIdx], to = currencies[exchangeToIdx]
    const result = amount * from.rate / to.rate
    const resultStr = result < 1 ? result.toFixed(6) : result < 100 ? result.toFixed(4) : result.toFixed(2)
    this.setData({ toolResult: resultStr, toolResultDesc: amount + ' ' + from.name + ' = ' + resultStr + ' ' + to.name })
  },

  onLengthInput(e) { this._onUnitInput('length', e) },
  onLengthFromChange(e) { this._onPickerChange('lengthFromIdx', e) },
  onLengthToChange(e) { this._onPickerChange('lengthToIdx', e) },
  swapLength() { this._swapUnits('length') },
  calcLength() { this._autoCalcUnit('length') },

  onWeightInput(e) { this._onUnitInput('weight', e) },
  onWeightFromChange(e) { this._onPickerChange('weightFromIdx', e) },
  onWeightToChange(e) { this._onPickerChange('weightToIdx', e) },
  swapWeight() { this._swapUnits('weight') },
  calcWeight() { this._autoCalcUnit('weight') },

  onAreaInput(e) { this._onUnitInput('area', e) },
  onAreaFromChange(e) { this._onPickerChange('areaFromIdx', e) },
  onAreaToChange(e) { this._onPickerChange('areaToIdx', e) },
  swapArea() { this._swapUnits('area') },
  calcArea() { this._autoCalcUnit('area') },

  onVolumeInput(e) { this._onUnitInput('volume', e) },
  onVolumeFromChange(e) { this._onPickerChange('volumeFromIdx', e) },
  onVolumeToChange(e) { this._onPickerChange('volumeToIdx', e) },
  swapVolume() { this._swapUnits('volume') },
  calcVolume() { this._autoCalcUnit('volume') },

  onTempInput(e) { this.setData({ tempInput: e.detail.value }) },
  onTempFromChange(e) { this.setData({ tempFromIdx: parseInt(e.detail.value) }) },
  onTempToChange(e) { this.setData({ tempToIdx: parseInt(e.detail.value) }) },
  swapTemp() {
    this.setData({ tempFromIdx: this.data.tempToIdx, tempToIdx: this.data.tempFromIdx })
    if (this.data.tempInput) this.calcTemp()
  },
  calcTemp() {
    const { tempInput, tempFromIdx, tempToIdx, tempUnits } = this.data
    const val = parseFloat(tempInput)
    if (isNaN(val)) { wx.showToast({ title: '请输入温度', icon: 'none' }); return }
    let celsius
    if (tempFromIdx === 0) celsius = val
    else if (tempFromIdx === 1) celsius = (val - 32) * 5 / 9
    else celsius = val - 273.15
    let result
    if (tempToIdx === 0) result = celsius
    else if (tempToIdx === 1) result = celsius * 9 / 5 + 32
    else result = celsius + 273.15
    this.setData({
      toolResult: parseFloat(result.toFixed(4)).toString(),
      toolResultDesc: val + ' ' + tempUnits[tempFromIdx].name + ' = ' + parseFloat(result.toFixed(4)) + ' ' + tempUnits[tempToIdx].name
    })
  },

  onSpeedInput(e) { this._onUnitInput('speed', e) },
  onSpeedFromChange(e) { this._onPickerChange('speedFromIdx', e) },
  onSpeedToChange(e) { this._onPickerChange('speedToIdx', e) },
  swapSpeed() { this._swapUnits('speed') },
  calcSpeed() { this._autoCalcUnit('speed') },

  onTimeInput(e) { this._onUnitInput('time', e) },
  onTimeFromChange(e) { this._onPickerChange('timeFromIdx', e) },
  onTimeToChange(e) { this._onPickerChange('timeToIdx', e) },
  swapTime() { this._swapUnits('time') },
  calcTime() { this._autoCalcUnit('time') },

  onBaseInput(e) {
    const val = e.detail.value
    this.setData({ baseInput: val })
    if (!val) { this.setData({ baseBin: '', baseOct: '', baseDec: '', baseHex: '' }); return }
    try {
      let num
      if (val.startsWith('0x') || val.startsWith('0X')) num = parseInt(val, 16)
      else if (val.startsWith('0b') || val.startsWith('0B')) num = parseInt(val, 2)
      else if (val.startsWith('0o') || val.startsWith('0O')) num = parseInt(val, 8)
      else num = parseInt(val, 10)
      if (isNaN(num)) return
      this.setData({
        baseBin: num.toString(2), baseOct: num.toString(8),
        baseDec: num.toString(10), baseHex: num.toString(16).toUpperCase()
      })
    } catch (err) {}
  },

  onTaxIncomeInput(e) { this.setData({ taxIncome: e.detail.value }) },
  onTaxInsuranceInput(e) { this.setData({ taxInsurance: e.detail.value }) },
  onTaxSpecialInput(e) { this.setData({ taxSpecial: e.detail.value }) },
  calcTax() {
    const { taxIncome, taxInsurance, taxSpecial } = this.data
    const income = parseFloat(taxIncome)
    const insurance = parseFloat(taxInsurance) || 0
    const special = parseFloat(taxSpecial) || 0
    if (isNaN(income) || income <= 0) { wx.showToast({ title: '请输入月收入', icon: 'none' }); return }
    const threshold = 5000
    const taxable = income - threshold - insurance - special
    if (taxable <= 0) {
      this.setData({
        toolResult: '¥0.00', toolResultDesc: '无需缴纳个税',
        taxBreakdown: [
          { label: '月收入', value: '¥' + income.toFixed(2) },
          { label: '起征点', value: '¥5000.00' },
          { label: '五险一金', value: '¥' + insurance.toFixed(2) },
          { label: '专项附加', value: '¥' + special.toFixed(2) },
          { label: '应纳税所得额', value: '¥' + taxable.toFixed(2) }
        ]
      }); return
    }
    const brackets = [
      { limit: 3000, rate: 0.03, deduction: 0 },
      { limit: 12000, rate: 0.10, deduction: 210 },
      { limit: 25000, rate: 0.20, deduction: 1410 },
      { limit: 35000, rate: 0.25, deduction: 2660 },
      { limit: 55000, rate: 0.30, deduction: 4410 },
      { limit: 80000, rate: 0.35, deduction: 7160 },
      { limit: Infinity, rate: 0.45, deduction: 15160 }
    ]
    let tax = 0, rateUsed = 0
    for (const b of brackets) {
      if (taxable <= b.limit) { tax = taxable * b.rate - b.deduction; rateUsed = b.rate; break }
    }
    tax = Math.max(0, tax)
    const afterTax = income - insurance - tax
    this.setData({
      toolResult: '¥' + tax.toFixed(2),
      toolResultDesc: '月缴个税 ' + tax.toFixed(2) + ' 元，到手 ' + afterTax.toFixed(2) + ' 元',
      taxBreakdown: [
        { label: '月收入', value: '¥' + income.toFixed(2) },
        { label: '起征点', value: '¥5000.00' },
        { label: '五险一金', value: '¥' + insurance.toFixed(2) },
        { label: '专项附加扣除', value: '¥' + special.toFixed(2) },
        { label: '应纳税所得额', value: '¥' + taxable.toFixed(2) },
        { label: '适用税率', value: (rateUsed * 100) + '%' },
        { label: '应缴个税', value: '¥' + tax.toFixed(2) },
        { label: '到手工资', value: '¥' + afterTax.toFixed(2) }
      ]
    })
  },

  onMortgageAmountInput(e) { this.setData({ mortgageAmount: e.detail.value }) },
  onMortgageYearsInput(e) { this.setData({ mortgageYears: e.detail.value }) },
  onMortgageRateInput(e) { this.setData({ mortgageRate: e.detail.value }) },
  switchMortgageMethod(e) { this.setData({ mortgageMethod: e.currentTarget.dataset.method }) },
  calcMortgage() {
    const { mortgageAmount, mortgageYears, mortgageRate, mortgageMethod } = this.data
    const amount = parseFloat(mortgageAmount) * 10000
    const years = parseFloat(mortgageYears) || 30
    const annualRate = parseFloat(mortgageRate) || 3.85
    if (isNaN(amount) || amount <= 0) { wx.showToast({ title: '请输入贷款金额', icon: 'none' }); return }
    const monthlyRate = annualRate / 100 / 12
    const months = years * 12
    const schedule = []
    let totalPayment = 0
    if (mortgageMethod === 'equal_payment') {
      const monthly = amount * monthlyRate * Math.pow(1 + monthlyRate, months) / (Math.pow(1 + monthlyRate, months) - 1)
      totalPayment = monthly * months
      let remain = amount
      for (let i = 1; i <= Math.min(months, 12); i++) {
        const interest = remain * monthlyRate
        const principal = monthly - interest
        remain -= principal
        schedule.push({ month: i, payment: monthly.toFixed(2), principal: principal.toFixed(2), interest: interest.toFixed(2) })
      }
      const totalInterest = totalPayment - amount
      this.setData({
        toolResult: '¥' + monthly.toFixed(2) + '/月',
        toolResultDesc: '总还款 ' + (totalPayment / 10000).toFixed(2) + '万，利息 ' + (totalInterest / 10000).toFixed(2) + '万',
        mortgageSchedule: schedule
      })
    } else {
      const monthlyPrincipal = amount / months
      let remain = amount
      totalPayment = 0
      for (let i = 1; i <= months; i++) {
        const interest = remain * monthlyRate
        totalPayment += monthlyPrincipal + interest
        if (i <= 12) {
          schedule.push({ month: i, payment: (monthlyPrincipal + interest).toFixed(2), principal: monthlyPrincipal.toFixed(2), interest: interest.toFixed(2) })
        }
        remain -= monthlyPrincipal
      }
      const firstPayment = amount * monthlyRate + monthlyPrincipal
      const totalInterest = totalPayment - amount
      this.setData({
        toolResult: '¥' + firstPayment.toFixed(2) + '/月（首月）',
        toolResultDesc: '总还款 ' + (totalPayment / 10000).toFixed(2) + '万，利息 ' + (totalInterest / 10000).toFixed(2) + '万（逐月递减）',
        mortgageSchedule: schedule
      })
    }
  },

  onRelationInput(e) { this.setData({ relationInput: e.detail.value }) },
  fillRelation(e) { this.setData({ relationInput: e.currentTarget.dataset.val }) },
  calcRelation() {
    const { relationInput } = this.data
    if (!relationInput) { wx.showToast({ title: '请输入亲属关系', icon: 'none' }); return }
    const directMap = {
      '爸爸的爸爸': '爷爷', '爸爸的妈妈': '奶奶',
      '妈妈的爸爸': '外公', '妈妈的妈妈': '外婆',
      '爷爷的爸爸': '曾祖父', '爷爷的妈妈': '曾祖母',
      '奶奶的爸爸': '曾外祖父', '奶奶的妈妈': '曾外祖母',
      '外公的爸爸': '曾外祖父', '外公的妈妈': '曾外祖母',
      '外婆的爸爸': '曾外祖父', '外婆的妈妈': '曾外祖母',
      '爸爸的哥哥': '伯伯', '爸爸的弟弟': '叔叔',
      '爸爸的姐姐': '姑姑', '爸爸的妹妹': '姑姑',
      '妈妈的哥哥': '舅舅', '妈妈的弟弟': '舅舅',
      '妈妈的姐姐': '姨妈', '妈妈的妹妹': '姨妈',
      '哥哥的妻子': '嫂子', '弟弟的妻子': '弟妹',
      '姐姐的丈夫': '姐夫', '妹妹的丈夫': '妹夫',
      '哥哥的儿子': '侄子', '哥哥的女儿': '侄女',
      '弟弟的儿子': '侄子', '弟弟的女儿': '侄女',
      '姐姐的儿子': '外甥', '姐姐的女儿': '外甥女',
      '妹妹的儿子': '外甥', '妹妹的女儿': '外甥女',
      '儿子的儿子': '孙子', '儿子的女儿': '孙女',
      '女儿的儿子': '外孙', '女儿的女儿': '外孙女',
      '儿子的妻子': '儿媳', '女儿的丈夫': '女婿',
      '伯伯的儿子': '堂兄弟', '伯伯的女儿': '堂姐妹',
      '叔叔的儿子': '堂兄弟', '叔叔的女儿': '堂姐妹',
      '舅舅的儿子': '表兄弟', '舅舅的女儿': '表姐妹',
      '姑姑的儿子': '表兄弟', '姑姑的女儿': '表姐妹',
      '姨妈的儿子': '表兄弟', '姨妈的女儿': '表姐妹'
    }
    const input = relationInput.replace(/\s/g, '')
    if (directMap[input]) {
      this.setData({ toolResult: directMap[input], toolResultDesc: '「' + input + '」应该称呼为「' + directMap[input] + '」' })
      return
    }
    const baseMap = ['爸爸', '妈妈', '爷爷', '奶奶', '外公', '外婆', '哥哥', '姐姐', '弟弟', '妹妹', '儿子', '女儿', '老公', '老婆', '丈夫', '妻子']
    if (baseMap.includes(input)) {
      this.setData({ toolResult: input, toolResultDesc: '直接称呼「' + input + '」即可' })
      return
    }
    this.setData({ toolResult: '暂不支持', toolResultDesc: '暂不支持「' + input + '」的关系查询，请尝试简化路径' })
  },

  onUppercaseInput(e) { this.setData({ uppercaseInput: e.detail.value }) },
  calcUppercase() {
    const { uppercaseInput } = this.data
    if (!uppercaseInput) { wx.showToast({ title: '请输入数字', icon: 'none' }); return }
    const num = parseFloat(uppercaseInput)
    if (isNaN(num)) { wx.showToast({ title: '请输入有效数字', icon: 'none' }); return }
    const digits = ['零', '壹', '贰', '叁', '肆', '伍', '陆', '柒', '捌', '玖']
    const units = ['', '拾', '佰', '仟']
    const bigUnits = ['', '万', '亿', '万亿']
    if (num === 0) { this.setData({ toolResult: '零元整', toolResultDesc: '零元整' }); return }
    const isNeg = num < 0
    const absNum = Math.abs(num)
    const intPart = Math.floor(absNum)
    const decPart = Math.round((absNum - intPart) * 100)
    const intToChinese = (n) => {
      if (n === 0) return '零'
      const str = n.toString()
      let result = ''
      const groups = []
      for (let i = str.length; i > 0; i -= 4) groups.unshift(str.substring(Math.max(0, i - 4), i))
      for (let g = 0; g < groups.length; g++) {
        const group = groups[g]
        let groupStr = '', zeroFlag = false
        for (let i = 0; i < group.length; i++) {
          const d = parseInt(group[i])
          const unitIdx = group.length - 1 - i
          if (d === 0) { zeroFlag = true }
          else {
            if (zeroFlag) { groupStr += '零'; zeroFlag = false }
            groupStr += digits[d] + units[unitIdx]
          }
        }
        if (groupStr) result += groupStr + bigUnits[groups.length - 1 - g]
      }
      return result
    }
    let result = ''
    if (isNeg) result = '负'
    result += intToChinese(intPart) + '元'
    if (decPart === 0) { result += '整' }
    else {
      const jiao = Math.floor(decPart / 10), fen = decPart % 10
      if (jiao > 0) result += digits[jiao] + '角'
      if (fen > 0) result += digits[fen] + '分'
    }
    this.setData({ toolResult: result, toolResultDesc: uppercaseInput + ' → ' + result })
  },

  onBmiHeightInput(e) { this.setData({ bmiHeight: e.detail.value }) },
  onBmiWeightInput(e) { this.setData({ bmiWeight: e.detail.value }) },
  calcBmi() {
    const { bmiHeight, bmiWeight } = this.data
    const h = parseFloat(bmiHeight), w = parseFloat(bmiWeight)
    if (isNaN(h) || isNaN(w) || h <= 0 || w <= 0) { wx.showToast({ title: '请输入身高体重', icon: 'none' }); return }
    const hm = h / 100
    const bmi = w / (hm * hm)
    let level, advice, color, position
    if (bmi < 18.5) { level = '偏瘦'; advice = '建议增加营养摄入，适当运动增肌'; color = '#3498db'; position = (bmi / 18.5) * 25 }
    else if (bmi < 24) { level = '正常'; advice = '体重正常，请继续保持健康的生活方式'; color = '#2ecc71'; position = 25 + ((bmi - 18.5) / 5.5) * 25 }
    else if (bmi < 28) { level = '偏胖'; advice = '建议控制饮食，增加有氧运动'; color = '#f1c40f'; position = 50 + ((bmi - 24) / 4) * 25 }
    else { level = '肥胖'; advice = '建议咨询医生，制定科学减重计划'; color = '#e74c3c'; position = 75 + Math.min((bmi - 28) / 12, 1) * 25 }
    position = Math.min(100, Math.max(0, position))
    this.setData({
      bmiResult: bmi.toFixed(1), bmiLevel: level, bmiAdvice: advice,
      bmiColor: color, bmiPosition: position,
      toolResult: bmi.toFixed(1), toolResultDesc: 'BMI ' + bmi.toFixed(1) + ' — ' + level
    })
  },

  onShareAppMessage() { return { title: '工具箱', path: '/pages/index/index' } }
})
