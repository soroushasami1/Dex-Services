const { ethers } = require('ethers')
// const bn = require('bn.js')
class HashService {

    constructor() { }

    async newPosition(params) {
        const { abi, contractAddress, token0, token1, fee, tickLower, tickUpper, amount0Desired, amount1Desired, amount0Min, amount1Min, recipient, deadline } = params;
        const contract = new ethers.Contract(contractAddress, abi);
        const hash = await contract.mint.populateTransaction({
            token0: token0,
            token1: token1,
            fee: fee,
            tickLower: tickLower,
            tickUpper: tickUpper,
            amount0Desired: amount0Desired,
            amount1Desired: amount1Desired,
            amount0Min: amount0Min,
            amount1Min: amount1Min,
            recipient: recipient,
            deadline: deadline
        });
        return hash;
    }

    async closePosition(params) {
        const { abi, contractAddress, tokenId, liquidity, amount0Min, amount1Min, deadline } = params;
        const contract = new ethers.Contract(contractAddress, abi);
        const hash = await contract.decreaseLiquidity.populateTransaction({
            tokenId: tokenId,
            liquidity: liquidity,
            amount0Min: amount0Min,
            amount1Min: amount1Min,
            deadline: deadline
        })
        return hash
    }


    async swapExactIn(params) {
        const { abi, contractAddress, token0, token1, fee, amount, slippage, recipient, deadline, fee1, token2 } = params
        let path
        // if (!token2) {
        path = ethers.solidityPacked(['address', 'uint24', 'address'], [token0, fee, token1])
        // } else {
        //     path = ethers.solidityPacked(['address', 'uint24', 'address', 'uint24', 'address'], [token0, fee, token1, fee1, token2])
        // }
        const contract = new ethers.Contract(contractAddress, abi);
        const hash = await contract.exactInput.populateTransaction({
            path: path,
            recipient: recipient,
            deadline: deadline,
            amountIn: amount,
            amountOutMinimum: slippage
        })
        return hash
    }

    async swapExactOut(params) {
        const { abi, contractAddress, token0, token1, fee, amount, slippage, recipient, deadline, fee1, token2 } = params
        let path
        // if (!token2) {
        path = ethers.solidityPacked(['address', 'uint24', 'address'], [token0, fee, token1])
        // } else {
        //     path = ethers.solidityPacked(['address', 'uint24', 'address', 'uint24', 'address'], [token0, fee, token1, fee1, token2])
        // }
        const contract = new ethers.Contract(contractAddress, abi);
        const hash = await contract.exactOutput.populateTransaction({
            path: path,
            recipient: recipient,
            deadline: deadline,
            amountOut: amount,
            amountInMaximum: slippage
        })
        return hash
    }

    async createPool(params) {
        var calls = []
        const { abi, contractAddress, token0, token1, fee, price, tickLower, tickUpper, amount0Desired, amount1Desired, amount0Min, amount1Min, recipient, deadline } = params
        const contract = new ethers.Contract(contractAddress, abi);
        const createPoolHash = await contract.createAndInitializePoolIfNecessary.populateTransaction(
            token0,
            token1,
            fee,
            price)//sqrtPrice_x96.toString()
        calls.push(createPoolHash.data)
        const newPositionHash = await contract.mint.populateTransaction({
            token0: token0, token1: token1, fee: fee, tickLower: tickLower,
            tickUpper: tickUpper, amount0Desired: amount0Desired, amount1Desired: amount1Desired,
            amount0Min: amount0Min, amount1Min: amount1Min, recipient: recipient, deadline: deadline
        })

        calls.push(newPositionHash.data)
        const multiCallHash = await contract.multicall.populateTransaction(calls)
        return multiCallHash
    }
}

module.exports = HashService







// const sqrtPrice = Math.sqrt(price)
// const sqrtPrice_x96 = new bn(sqrtPrice).mul(new bn(2).pow(new bn(96)))
