const mongoose = require('mongoose')
const configDecoder = require('../utils/config.decoder')

module.exports.connect = () => {
    const mongoURI = configDecoder.decode().MONGO_URI
    mongoose.connect(mongoURI)
    console.log('Database Connected Successfully')
}

