const Joi = require('joi')
Joi.objectId = require('joi-objectid')(Joi);

module.exports = {
    quoteExact: Joi.object({
        token0: Joi.string().required(),
        token1: Joi.string().required(),
        amount: Joi.string().required(),
    }),
    getAmountForLiquidity: Joi.object({
        token0: Joi.string().required(),
        token1: Joi.string().required(),
        fee: Joi.string().required(),
        tickLower: Joi.string().required(),
        tickUpper: Joi.string().required(),
        amount0: Joi.string().required(),
        amount1: Joi.string().required(),
        aToB: Joi.boolean().required()
    })
}