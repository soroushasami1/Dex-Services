const Joi = require('joi')
Joi.objectId = require('joi-objectid')(Joi);

module.exports = {
    getMarketStats: Joi.object({
        chain: Joi.string().required(),
        poolAddress: Joi.string().required()
    })
}