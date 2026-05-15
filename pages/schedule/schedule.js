const storage = require('../../utils/storage')

Page({
  data: {
    currentWeek: 1,
    todayIndex: -1,
    weekdays: ['周一', '周二', '周三', '周四', '周五', '周六', '周日'],
    sections: [],
    courseMap: {},
    // 课程弹窗
    showModal: false,
    editingId: '',
    form: {
      name: '', teacher: '', room: '',
      day: 1, startSection: 1, endSection: 1,
      weeks: [], color: '#4ECDC4'
    },
    colorOptions: ['#4ECDC4', '#FF6B6B', '#45B7D1', '#96CEB4', '#FFEAA7', '#DDA0DD', '#F0B27A', '#AED6F1', '#82E0AA', '#F1948A'],
    dayNames: ['周一', '周二', '周三', '周四', '周五', '周六', '周日'],
    weekRange: [],
    sectionPickerRange: [],
    // 设置弹窗
    showSettings: false,
    editSections: [],
    totalSections: 10
  },

  onLoad: function () {
    this._initSettings()
    this._initWeekRange()
  },

  onShow: function () {
    this._loadCourses()
    const today = new Date().getDay()
    this.setData({ todayIndex: today === 0 ? 6 : today - 1 })
  },

  _initSettings: function () {
    let settings = storage.get('courseSettings', null)
    if (!settings) {
      const defaultTimes = [
        ['08:00', '08:45'], ['08:55', '09:40'], ['10:00', '10:45'],
        ['10:55', '11:40'], ['14:00', '14:45'], ['14:55', '15:40'],
        ['16:00', '16:45'], ['16:55', '17:40'], ['19:00', '19:45'],
        ['19:55', '20:40']
      ]
      const sections = defaultTimes.map((t, i) => ({
        index: i + 1, startTime: t[0], endTime: t[1]
      }))
      settings = { totalSections: 10, sections: sections }
      storage.set('courseSettings', settings)
    }
    const sectionPickerRange = []
    for (let i = 1; i <= settings.totalSections; i++) sectionPickerRange.push('第 ' + i + ' 节')
    this.setData({
      sections: settings.sections,
      sectionPickerRange: sectionPickerRange,
      totalSections: settings.totalSections
    })
  },

  _initWeekRange: function () {
    const arr = []
    for (let i = 1; i <= 24; i++) arr.push(i)
    this.setData({ weekRange: arr })
  },

  _loadCourses: function () {
    const courses = storage.get('courses', [])
    const { currentWeek } = this.data
    const courseMap = {}
    courses.forEach(function (c) {
      if (c.weeks && c.weeks.indexOf(currentWeek) === -1) return
      for (let s = c.startSection; s <= c.endSection; s++) {
        const key = c.day + '-' + s
        if (!courseMap[key]) courseMap[key] = []
        courseMap[key].push({
          id: c.id, name: c.name, teacher: c.teacher || '',
          room: c.room || '', day: c.day,
          startSection: c.startSection, endSection: c.endSection,
          color: c.color || '#4ECDC4',
          span: c.endSection - c.startSection + 1
        })
      }
    })
    this.setData({ courseMap: courseMap })
  },

  // ===== 周数 =====
  changeWeek: function (e) {
    const week = parseInt(e.detail.value) + 1
    this.setData({ currentWeek: week })
    this._loadCourses()
  },

  // ===== 课程弹窗 =====
  tapCell: function (e) {
    const day = e.currentTarget.dataset.day
    const section = e.currentTarget.dataset.section
    this.setData({
      showModal: true, editingId: '',
      form: {
        name: '', teacher: '', room: '',
        day: day, startSection: section, endSection: section,
        weeks: [],
        color: this.data.colorOptions[Math.floor(Math.random() * this.data.colorOptions.length)]
      }
    })
  },

  tapCourse: function (e) {
    const id = e.currentTarget.dataset.id
    const courses = storage.get('courses', [])
    const c = courses.find(function (item) { return item.id === id })
    if (!c) return
    this.setData({
      showModal: true, editingId: c.id,
      form: {
        name: c.name, teacher: c.teacher || '', room: c.room || '',
        day: c.day, startSection: c.startSection, endSection: c.endSection,
        weeks: c.weeks || [], color: c.color || '#4ECDC4'
      }
    })
  },

  longPressCourse: function (e) {
    const id = e.currentTarget.dataset.id
    var that = this
    wx.showActionSheet({
      itemList: ['编辑课程', '删除课程'],
      success: function (res) {
        if (res.tapIndex === 0) that.tapCourse(e)
        else if (res.tapIndex === 1) that._deleteCourse(id)
      }
    })
  },

  _deleteCourse: function (id) {
    var that = this
    wx.showModal({
      title: '确认删除', content: '确定要删除这门课程吗？',
      success: function (res) {
        if (res.confirm) {
          var courses = storage.get('courses', []).filter(function (c) { return c.id !== id })
          storage.set('courses', courses)
          that._loadCourses()
          wx.showToast({ title: '已删除', icon: 'success' })
        }
      }
    })
  },

  hideModal: function () { this.setData({ showModal: false }) },

  onFormNameInput: function (e) { this.setData({ 'form.name': e.detail.value }) },
  onFormTeacherInput: function (e) { this.setData({ 'form.teacher': e.detail.value }) },
  onFormRoomInput: function (e) { this.setData({ 'form.room': e.detail.value }) },
  onFormDayChange: function (e) { this.setData({ 'form.day': parseInt(e.detail.value) + 1 }) },
  onFormStartChange: function (e) {
    var val = parseInt(e.detail.value) + 1
    this.setData({ 'form.startSection': val, 'form.endSection': Math.max(val, this.data.form.endSection) })
  },
  onFormEndChange: function (e) {
    var val = parseInt(e.detail.value) + 1
    this.setData({ 'form.endSection': val, 'form.startSection': Math.min(val, this.data.form.startSection) })
  },

  toggleFormWeek: function (e) {
    var week = e.currentTarget.dataset.week
    var weeks = this.data.form.weeks.slice()
    var idx = weeks.indexOf(week)
    if (idx > -1) weeks.splice(idx, 1)
    else weeks.push(week)
    weeks.sort(function (a, b) { return a - b })
    this.setData({ 'form.weeks': weeks })
  },
  selectAllWeeks: function () {
    var arr = []; for (var i = 1; i <= 24; i++) arr.push(i)
    this.setData({ 'form.weeks': arr })
  },
  selectOddWeeks: function () {
    var arr = []; for (var i = 1; i <= 24; i += 2) arr.push(i)
    this.setData({ 'form.weeks': arr })
  },
  selectEvenWeeks: function () {
    var arr = []; for (var i = 2; i <= 24; i += 2) arr.push(i)
    this.setData({ 'form.weeks': arr })
  },
  clearFormWeeks: function () { this.setData({ 'form.weeks': [] }) },
  pickColor: function (e) { this.setData({ 'form.color': e.currentTarget.dataset.color }) },

  saveCourse: function () {
    var form = this.data.form
    var editingId = this.data.editingId
    if (!form.name.trim()) { wx.showToast({ title: '请输入课程名称', icon: 'none' }); return }
    if (form.weeks.length === 0) { wx.showToast({ title: '请选择上课周数', icon: 'none' }); return }

    var courses = storage.get('courses', [])
    var courseData = {
      id: editingId || storage.generateId(),
      name: form.name.trim(), teacher: form.teacher.trim(), room: form.room.trim(),
      day: form.day, startSection: form.startSection, endSection: form.endSection,
      weeks: form.weeks, color: form.color
    }
    if (editingId) courses = courses.map(function (c) { return c.id === editingId ? courseData : c })
    else courses.push(courseData)

    storage.set('courses', courses)
    this.setData({ showModal: false })
    this._loadCourses()
    wx.showToast({ title: '保存成功', icon: 'success' })
  },

  // ===== 设置弹窗 =====
  openSettings: function () {
    const settings = storage.get('courseSettings', { totalSections: 10, sections: [] })
    this.setData({
      showSettings: true,
      totalSections: settings.totalSections,
      editSections: settings.sections.map(function (s) { return { index: s.index, startTime: s.startTime, endTime: s.endTime } })
    })
  },

  hideSettings: function () { this.setData({ showSettings: false }) },

  onTotalChange: function (e) {
    var total = parseInt(e.detail.value) + 1
    var editSections = this.data.editSections.slice()
    while (editSections.length < total) {
      var last = editSections.length
      editSections.push({ index: last + 1, startTime: '', endTime: '' })
    }
    this.setData({ totalSections: total, editSections: editSections })
  },

  onSectionStartChange: function (e) {
    var idx = e.currentTarget.dataset.index
    var key = 'editSections[' + idx + '].startTime'
    this.setData({ [key]: e.detail.value })
  },

  onSectionEndChange: function (e) {
    var idx = e.currentTarget.dataset.index
    var key = 'editSections[' + idx + '].endTime'
    this.setData({ [key]: e.detail.value })
  },

  saveSettings: function () {
    var editSections = this.data.editSections
    var total = this.data.totalSections
    var sections = []
    for (var i = 0; i < total; i++) {
      var s = editSections[i] || { index: i + 1, startTime: '', endTime: '' }
      sections.push({ index: i + 1, startTime: s.startTime || '', endTime: s.endTime || '' })
    }
    var settings = { totalSections: total, sections: sections }
    storage.set('courseSettings', settings)

    var sectionPickerRange = []
    for (var j = 1; j <= total; j++) sectionPickerRange.push('第 ' + j + ' 节')
    this.setData({ sections: sections, sectionPickerRange: sectionPickerRange, totalSections: total, showSettings: false })
    this._loadCourses()
    wx.showToast({ title: '设置已保存', icon: 'success' })
  },

  addSection: function () {
    var editSections = this.data.editSections.slice()
    editSections.push({ index: editSections.length + 1, startTime: '', endTime: '' })
    this.setData({ editSections: editSections, totalSections: editSections.length })
  },

  removeSection: function () {
    if (this.data.editSections.length <= 1) return
    var editSections = this.data.editSections.slice()
    editSections.pop()
    this.setData({ editSections: editSections, totalSections: editSections.length })
  }
})
