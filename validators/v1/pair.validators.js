const Joi = require('joi')
Joi.objectId = require('joi-objectid')(Joi);

module.exports = {
    newPair: Joi.object({
        token0: Joi.object({
            address: Joi.string().required(),
            balance: Joi.number().min(0).optional(),
        }).required(),
        token1: Joi.object({
            address: Joi.string().required(),
            balance: Joi.number().min(0).optional(),
        }).required(),
        fee: Joi.number().required(),
    }),
    getPairById: Joi.object({
        pairId: Joi.objectId().required()
    }),
    getPair: Joi.object({
        token0: Joi.string().required(),
        token1: Joi.string().required(),
        fee: Joi.string().required(),
    }),

    updatePair: Joi.object({
        pairId: Joi.objectId().required()
    })
    ,
    getPairWithToken: Joi.object({
        token0: Joi.string().required(),
        token1: Joi.string().required(),
        fee: Joi.number().required(),
    })
}