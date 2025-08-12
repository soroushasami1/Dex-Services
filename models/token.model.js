const mongoose = require('mongoose');

const tokenSchema = new mongoose.Schema({
    address: { type: String, required: true, index: true },
    name: { type: String, index: true },
    symbol: { type: String, index: true },
    decimals: { type: Number },
    total_supply: { type: Number },
    total_supply_formatted: { type: Number }
})

const Token = mongoose.model('Token', tokenSchema);
module.exports = Token
