const uniswapSDK = require('@uniswap/v3-sdk')
const { BN } = require('bn.js')
const JSBI = require('jsbi').default
// const JSBigInt = JSBI.BigInt()

class UniswapService {
    constructor() {

    }

    async getAmountForLiquidity(params) {
        const { priceLower, priceUpper } = params
        let sqrtRatioAX96 = new BN(priceLower).mul(new BN(2).pow(new BN(96)))
        let sqrtRatioBX96 = new BN(priceUpper).mul(new BN(2).pow(new BN(96)))
        let tickLower = uniswapSDK.TickMath.getTickAtSqrtRatio(JSBI.BigInt(sqrtRatioAX96.toString()))
        let tickUpper = uniswapSDK.TickMath.getTickAtSqrtRatio(JSBI.BigInt(sqrtRatioBX96.toString()))
        return { tickLower, tickUpper }
    }
}

module.exports = UniswapService






















// async getAmount0ForLiquidity(sqrtRatioAX96_amount, sqrtRatioBX96_amount, liquidity_amount) {
//     const liquidity = new BN(liquidity_amount)
//     const sqrtRatioAX96 = new BN(sqrtRatioAX96_amount)
//     const sqrtRatioBX96 = new BN(sqrtRatioBX96_amount)
//     if (sqrtRatioAX96.gt(sqrtRatioBX96)) (sqrtRatioAX96, sqrtRatioBX96) = (sqrtRatioBX96, sqrtRatioAX96);
//     const nominator = liquidity.shln(new BN(96)).mul(new BN(sqrtRatioBX96.sub(sqrtRatioAX96)))
//     const denominator = sqrtRatioBX96.div(sqrtRatioAX96)
//     return nominator.div(denominator)
// }
// async getAmount1ForLiquidity(sqrtRatioAX96_amount, sqrtRatioBX96_amount, liquidity_amount) {
//     const liquidity = new BN(liquidity_amount)
//     const sqrtRatioAX96 = new BN(sqrtRatioAX96_amount)
//     const sqrtRatioBX96 = new BN(sqrtRatioBX96_amount)
//     if (sqrtRatioAX96.gt(sqrtRatioBX96)) (sqrtRatioAX96, sqrtRatioBX96) = (sqrtRatioBX96, sqrtRatioAX96);
//     const nominator = (liquidity).mul(new BN(sqrtRatioBX96.sub(sqrtRatioAX96)))
//     const denominator = new BN(2).pow(new BN(96))
//     return nominator.div(denominator)
// }