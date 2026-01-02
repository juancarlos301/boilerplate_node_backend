const checkValue = (value, type) => {
  let newValue = value || ''
  if (type === 'boolean') {
    newValue = value
  }
  if (type === 'string') {
    newValue = newValue.toString().trim()
    newValue = newValue.trimStart()
  }
  return newValue !== ''
}

module.exports = { checkValue }
