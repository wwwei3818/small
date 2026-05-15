function get(key, defaultValue) {
  try {
    const value = wx.getStorageSync(key)
    return value !== '' && value !== undefined ? value : defaultValue
  } catch (e) {
    return defaultValue
  }
}

function set(key, value) {
  try {
    wx.setStorageSync(key, value)
    return true
  } catch (e) {
    return false
  }
}

function remove(key) {
  try {
    wx.removeStorageSync(key)
    return true
  } catch (e) {
    return false
  }
}

function generateId() {
  return Date.now().toString(36) + Math.random().toString(36).substr(2, 5)
}

module.exports = { get, set, remove, generateId }
