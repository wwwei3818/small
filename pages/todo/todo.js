const storage = require('../../utils/storage')

Page({
  data: {
    todos: [],
    filteredTodos: [],
    completedCount: 0,
    newTodo: '',
    filter: 'all',
    showAddModal: false
  },

  onLoad: function () {
    this.loadTodos()
  },

  _updateDisplay: function () {
    const { todos, filter } = this.data
    let filteredTodos = todos
    if (filter === 'active') {
      filteredTodos = todos.filter(todo => !todo.completed)
    } else if (filter === 'completed') {
      filteredTodos = todos.filter(todo => todo.completed)
    }
    const completedCount = todos.filter(todo => todo.completed).length
    this.setData({ filteredTodos, completedCount })
  },

  loadTodos: function () {
    const todos = storage.get('todos', [])
    this.setData({ todos })
    this._updateDisplay()
  },

  saveTodos: function () {
    storage.set('todos', this.data.todos)
  },

  handleInput: function (e) {
    this.setData({ newTodo: e.detail.value })
  },

  addTodo: function () {
    const { newTodo, todos } = this.data
    if (!newTodo.trim()) {
      wx.showToast({ title: '请输入内容', icon: 'none' })
      return
    }

    const todo = {
      id: storage.generateId(),
      text: newTodo.trim(),
      completed: false,
      createdAt: new Date().toLocaleString('zh-CN')
    }

    const newTodos = [todo, ...todos]
    this.setData({ todos: newTodos, newTodo: '', showAddModal: false })
    this.saveTodos()
    this._updateDisplay()
    wx.showToast({ title: '添加成功', icon: 'success' })
  },

  toggleTodo: function (e) {
    const id = e.currentTarget.dataset.id
    const { todos } = this.data
    const newTodos = todos.map(todo =>
      todo.id === id ? { ...todo, completed: !todo.completed } : todo
    )
    this.setData({ todos: newTodos })
    this.saveTodos()
    this._updateDisplay()
  },

  deleteTodo: function (e) {
    const id = e.currentTarget.dataset.id
    const { todos } = this.data

    wx.showModal({
      title: '确认删除',
      content: '确定要删除这个待办吗？',
      success: (res) => {
        if (res.confirm) {
          const newTodos = todos.filter(todo => todo.id !== id)
          this.setData({ todos: newTodos })
          this.saveTodos()
          this._updateDisplay()
          wx.showToast({ title: '删除成功', icon: 'success' })
        }
      }
    })
  },

  setFilter: function (e) {
    const filter = e.currentTarget.dataset.filter
    this.setData({ filter })
    this._updateDisplay()
  },

  clearCompleted: function () {
    const { todos } = this.data
    const activeTodos = todos.filter(todo => !todo.completed)
    this.setData({ todos: activeTodos })
    this.saveTodos()
    this._updateDisplay()
    wx.showToast({ title: '已清除已完成', icon: 'success' })
  },

  openAddModal: function () {
    this.setData({ showAddModal: true })
  },

  closeAddModal: function () {
    this.setData({ showAddModal: false, newTodo: '' })
  }
})
