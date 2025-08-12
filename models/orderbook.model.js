const mongoose = require('mongoose');

const orderBookSchema = new mongoose.Schema({
    token0: {
        address: { type: String, required: true, index: true },
        value: { type: Number, required: true },
    },
    token1: {
        address: { type: String, required: true, index: true },
        value: { type: Number, required: true },
    },
    pool: { type: String, required: true },
    expire: { type: Date },
    priceExpected: { type: Number, required: true }
})

const OrderBook = mongoose.model('OrderBook', orderBookSchema);
module.exports = OrderBook
