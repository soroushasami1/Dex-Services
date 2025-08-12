// const { ethers } = require('ethers')
// class WebhookService {
//     constructor(contractInterface) {
//         this.contractInterface = contractInterface
//     }

//     async processLogs(logs) {
//         logs.forEach((log) => {
//             try {
//                 const formattedLog = {
//                     address: log.address,
//                     topics: [log.topic0, log.topic1, log.topic2, log.topic3].filter(Boolean),
//                     data: log.data
//                 }
//                 const parsedLog = this.contractInterface.parseLog(formattedLog)
//                 console.log(parsedLog)
//             } catch (error) {
//                 console.error('Error decoding log:', error)
//             }
//         })
//     }

// }