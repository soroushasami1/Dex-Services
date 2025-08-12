const axios = require('axios')

class CoinGeckoService {
    constructor() {
        this.url = config.get('COINGECKO')
    }

    async marketStats(params) {
        const { chain, poolAddress } = params
        const endpoint = `${this.url}/${chain}/pools/${poolAddress}`
        const response = await axios.get(endpoint)
        return response.data
    }

    async getChartData(params) {
        const { chain, poolAddress, timeFrame } = params
        const endpoint = `${this.url}/${chain}/pools/${poolAddress}/ohlcv/${timeFrame}`
        const response = await axios.get(endpoint)
        return response.data
    }
}

module.exports = CoinGeckoService