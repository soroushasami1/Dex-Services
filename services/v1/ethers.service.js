const { ethers } = require('ethers')

class EthersService {
    constructor() {
        this.rpcUrl = config.get('RPC_URL')
    }

    async pairExist(params) {
        const { abi, contractAddress, token0, token1, fee } = params
        const provider = new ethers.JsonRpcProvider(this.rpcUrl)
        const contract = new ethers.Contract(contractAddress, abi, provider)
        const pairContract = await contract.getPool(token0, token1, fee)
        return pairContract
    }

    async pairData(params) {
        const { abi, poolAddress } = params
        const provider = new ethers.JsonRpcProvider(this.rpcUrl)
        const contract = new ethers.Contract(poolAddress, abi, provider)
        const pairContract = await contract.slot0()
        return pairContract
    }

    async quoteExactInput(params) {
        const { abi, contractAddress, token0, token1, fee, amount, fee1, token2 } = params
        const provider = new ethers.JsonRpcProvider(this.rpcUrl)
        const contract = new ethers.Contract(contractAddress, abi, provider)
        let path
        // if (!token2) {
        path = ethers.solidityPacked(['address', 'uint24', 'address'], [token0, fee, token1])
        // } else {
        // path = ethers.solidityPacked(['address', 'uint24', 'address', 'uint24', 'address'], [token0, fee, token1, fee1, token2])
        // }
        const quote = await contract.quoteExactInput(path, amount)
        return quote
    }

    async quoteExactOutput(params) {
        const { abi, contractAddress, token0, token1, fee, amount, fee1, token2 } = params
        const provider = new ethers.JsonRpcProvider(this.rpcUrl)
        const contract = new ethers.Contract(contractAddress, abi, provider)
        let path
        // if (!token2) {
        path = ethers.solidityPacked(['address', 'uint24', 'address'], [token0, fee, token1])
        // } else {
        // path = ethers.solidityPacked(['address', 'uint24', 'address', 'uint24', 'address'], [token0, fee, token1, fee1, token2])
        // }
        const quote = await contract.quoteExactOutput(path, amount)
        return quote
    }

    async poolsState(params) {
        const { abi, contractAddress, poolAddresses } = params
        const provider = new ethers.JsonRpcProvider(this.rpcUrl)
        const contract = new ethers.Contract(contractAddress, abi, provider)
        const poolData = await contract.getPoolsStateV2(poolAddresses)
        return poolData
    }

    async addLiquidityQuote(params) {
        const { abi, contractAddress, tickLower, tickUpper, amount0, amount1, aToB, poolAddress } = params
        const provider = new ethers.JsonRpcProvider(this.rpcUrl)
        const contract = new ethers.Contract(contractAddress, abi, provider)
        const aToBBoolean = JSON.parse(aToB)
        const amountLiquidity = await contract.addLiquidityQuote(poolAddress, tickLower, tickUpper, amount0, amount1, aToBBoolean)
        return amountLiquidity
    }

    async getPositionsByIds(params) {
        const { abi, contractAddress, tokenIds, filterContract } = params
        const provider = new ethers.JsonRpcProvider(this.rpcUrl)
        const contract = new ethers.Contract(contractAddress, abi, provider)
        const positions = await contract.getPositionsByIds(filterContract, tokenIds)
        return positions
    }

}

module.exports = EthersService