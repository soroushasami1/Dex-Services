const DATA = require('./constants/data');

const MoralisClientService = require('./services/v1/moralisClient.service')
const moralisClientService = new MoralisClientService()

const ContractService = require('./services/v1/contract.service')
const contractService = new ContractService(moralisClientService)

const PairService = require('./services/v1/pair.service')
const pairService = new PairService()

const TokenService = require('./services/v1/token.service')
const tokenService = new TokenService()

const AutomationController = require('./controller/v1/automation.controller')
const automationController = new AutomationController(contractService, pairService, moralisClientService, tokenService)

module.exports = () => {

    automationController.processAutomation(1, 'FACTORY')
    automationController.processAutomation(1, 'POSITION_MANAGER_INCREASE')
    automationController.processAutomation(1, 'POSITION_MANAGER_DECREASE')
    automationController.processAutomation(1, 'ROUTER')


    const factoryContract = {
        chain: DATA.CHAIN,
        name: DATA.FACTORY_NAME,//44240646 start block for this contract in bsctestnet
        address: config.get('FACTORY_CONTRACT'),
        topic: DATA.FACTORY_TOPIC,
        abi: DATA.FACTORY_ABI
    }

    // const positionManager_Increase_Contract = {
    //     chain: DATA.CHAIN,
    //     name: DATA.POSITION_MANAGER_INC_NAME,
    //     address: config.get('POSITION_MANAGER_CONTRACT'),
    //     topic: DATA.POSITION_MANAGER_INC_TOPIC,
    //     abi: DATA.POSITION_MANAGER_INC_ABI
    // }

    // const positionManager_Decrease_Contract = {
    //     chain: DATA.CHAIN,
    //     name: DATA.POSITION_MANAGER_DEC_NAME,
    //     address: config.get('POSITION_MANAGER_CONTRACT'),
    //     topic: DATA.POSITION_MANAGER_DEC_TOPIC,
    //     abi: DATA.POSITION_MANAGER_DEC_ABI
    // }

    automationController.scheduleAutomation('factory', factoryContract.chain, factoryContract.name, factoryContract.address, factoryContract.topic, factoryContract.abi);
    // automationController.scheduleAutomation('positionManagerIncrease', positionManager_Increase_Contract.chain, positionManager_Increase_Contract.name, positionManager_Increase_Contract.address, positionManager_Increase_Contract.topic, positionManager_Increase_Contract.abi);
    // automationController.scheduleAutomation('positionManagerDecrease', positionManager_Decrease_Contract.chain, positionManager_Decrease_Contract.name, positionManager_Decrease_Contract.address, positionManager_Decrease_Contract.topic, positionManager_Decrease_Contract.abi);
}
































// factory
// {
//     transaction_hash: '0x57a6edd154f0b5602b28f603fc38d7a7111a94a2ba3fe6539ffb06b14c7c094f',
//     address: '0x264c2c935267ce12ada2a2f57839ac7424478515',
//     block_timestamp: '2024-09-28T09:15:29.000Z',
//     block_number: '44264741',
//     block_hash: '0x605c1bd9967a54dec5d044d70fee4f07b171e67d0d37ab93e3a43b1eec39e4ba',
//     data: {
//       token0: '0x282f0799b8c7e9121fa7fa5d03e4632a3024155e',
//       token1: '0xc8de62e937783cbfc68f5db2fc883408b5808c8d',
//       fee: '500',
//       tickSpacing: '10',
//       pool: '0x53c4219ccdbacc10456a7c6e99ecd38c2b802cf3'
//     }
//   }


// position manager - increase
// {
//     transaction_hash: '0x23c630842b54668bb7184ad39c0625f747c659724864e158feb43ec46efaffc7',
//     address: '0xe59c58a6e1b140419ce52a85cf42a138ef086fa6',
//     block_timestamp: '2024-09-28T09:18:56.000Z',
//     block_number: '44264810',
//     block_hash: '0xa2cf9fd8037347efaf012b55adc22b09bd382a2c36f1875109500f255d0a5292',
//     data: {
//       tokenId: '3',
//       liquidity: '1000000000000000000054',
//       amount0: '1000000000000000000000',
//       amount1: '1000000000000000000000'
//     }
//   }
