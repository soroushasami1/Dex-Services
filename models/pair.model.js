const mongoose = require('mongoose');

const pairSchema = new mongoose.Schema({
    token0: {
        address: { type: String, required: true, index: true },
        balance: { type: Number, default: 0 }
    },
    token1: {
        address: { type: String, required: true, index: true },
        balance: { type: Number, default: 0 }
    },
    pool: { type: String, required: true },
    fee: { type: Number, required: true, },
    price: { type: Number, default: 0 },
    liquidity: { type: String }
})

const Pair = mongoose.model('Pair', pairSchema);
module.exports = Pair
