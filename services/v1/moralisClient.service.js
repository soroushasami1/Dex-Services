const configDecoder = require('../../utils/config.decoder');
const Moralis = require('moralis').default;
class MoralisClient {
    constructor() {
        this.apiKey = configDecoder.decode().MORALIS_KEY;
        Moralis.start({ apiKey: this.apiKey });
    }

    async getContractEvents(params) {
        return Moralis.EvmApi.events.getContractEvents(params);
    }

    async getLatestBlock(chain) {
        try {
            const response = await Moralis.EvmApi.block.getDateToBlock({
                date: new Date(),
                chain: chain
            });
            return response.toJSON().block;
        } catch (error) {
            console.error('Error fetching latest block:', error);
            throw error;
        }
    }

    async tokenMetaData(params) {
        const { chain, token0, token1 } = params
        const response = await Moralis.EvmApi.token.getTokenMetadata({
            chain: chain,
            addresses: [
                token0,
                token1
            ]
        })
        return response.raw
    }


    async getNftsIds(params) {
        const { chain, walletAddress, contract } = params
        const response = await Moralis.EvmApi.nft.getWalletNFTs({
            chain: chain,
            format: "decimal",
            tokenAddresses: [
                contract
            ],
            mediaItems: false,
            address: walletAddress
        })
        const tokenIds = response.getResult().map(element => element.tokenId)
        return tokenIds
    }
}

module.exports = MoralisClient