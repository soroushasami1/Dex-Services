const BaseService = require('./base.service')
const Token = require('../../models/token.model')

class TokenService extends BaseService {
    constructor() {
        super(Token);
    }

    async addUnique(data) {
        const { address } = data
        const token = await super.findOneByFilter({ address: address })
        if (!token) {
            await super.add(data)
        }
    }
}

module.exports = TokenService