const Joi = require('joi')
Joi.objectId = require('joi-objectid')(Joi);

module.exports = {
    getPositions: Joi.object({
        walletAddress: Joi.string().required(),
        contract: Joi.string().required()
    })
}