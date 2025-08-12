const config = require('config')
const { StatusCodes } = require('http-status-codes')
const errors = require('../constants/errors')
const createError = require('../utils/error.handler')
module.exports.setData = () => {
    global.config = config
    global.StatusCodes = StatusCodes
    global.errors = errors
    global.createError = createError
}
