const { checkValue } = require('./checkValue')
const { isNumber } = require('./numbers')
const { decodeJWT } = require('./decodeJWT')
const { sendEmail } = require('./email')

module.exports = {
  checkValue,
  isNumber,
  decodeJWT,
  sendEmail
}
