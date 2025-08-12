const Joi = require('joi')
Joi.objectId = require('joi-objectid')(Joi);

module.exports = {
    newPositionHash: Joi.object({
        token0: Joi.string().required(),
        token1: Joi.string().required(),
        fee: Joi.number().required(),
        tickLower: Joi.number().required(),
        tickUpper: Joi.number().required(),
        amount0Desired: Joi.string().required(),
        amount1Desired: Joi.string().required(),
        amount0Min: Joi.string().required(),
        amount1Min: Joi.string().required(),
        recipient: Joi.string().required(),
        deadline: Joi.number().required()
    }),
    closePosition: Joi.object({
        tokenId: Joi.string().required(),
        liquidity: Joi.string().required(),
        amount0Min: Joi.string().required(),
        amount1Min: Joi.string().required(),
        deadline: Joi.number().required()
    }),
    createPool: Joi.object({
        token0: Joi.string().required(),
        token1: Joi.string().required(),
        fee: Joi.number().required(),
        price: Joi.string().required(),
        tickLower: Joi.number().required(),
        tickUpper: Joi.number().required(),
        amount0Desired: Joi.string().required(),
        amount1Desired: Joi.string().required(),
        amount0Min: Joi.string().required(),
        amount1Min: Joi.string().required(),
        recipient: Joi.string().required(),
        deadline: Joi.number().required()
    }),
    swap: Joi.object({
        swapType: Joi.string().required(),
        token0: Joi.string().required(),
        token1: Joi.string().required(),
        amount: Joi.string().required(),
        slippage: Joi.string().required(),
        recipient: Joi.string().required(),
        deadline: Joi.number().required()
    }),
    // swapExactOut: Joi.object({
    //     token0: Joi.string().required(),
    //     token1: Joi.string().required(),
    //     amountOut: Joi.string().required(),
    //     amountInMaximum: Joi.string().required(),
    //     recipient: Joi.string().required(),
    //     deadline: Joi.number().required()
    // })
}