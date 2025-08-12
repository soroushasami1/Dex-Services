const BaseService = require('./base.service')
const Contract = require('../../models/contract.model')

class ContractService extends BaseService {
    constructor(moralisClientService) {
        super(Contract);
        this.moralisClientService = moralisClientService;
    }

    async #getData(contractAddress, chain, topic, abi, fromBlock, toBlock) {
        const address = contractAddress;
        const response = await this.moralisClientService.getContractEvents({
            address,
            chain,
            topic,
            abi,
            fromBlock,
            toBlock,
        })
        return response.toJSON().result
    }

    async analyzeData(contractName, contractAddress, chain, topic, abi) {
        try {
            const contract = await super.findOneByFilter({ name: contractName })
            const fromBlock = contract.lastBlock + 1
            const latestBlock = await this.moralisClientService.getLatestBlock(chain)
            const data = await this.#getData(contractAddress, chain, topic, abi, fromBlock, latestBlock)
            return { data, latestBlock: Number(latestBlock) };
        } catch {
            console.log('CONTRACT SERVICE PROBLEM - IMP')
        }
    }
}
module.exports = ContractService
