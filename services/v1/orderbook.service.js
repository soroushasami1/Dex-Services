const BaseService = require('./base.service')
const OrderBook = require('../../models/orderbook.model')

class OrderBookService extends BaseService {
    constructor() {
        super(OrderBook);
    }
}

module.exports = OrderBookService