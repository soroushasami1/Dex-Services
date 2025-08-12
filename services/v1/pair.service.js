const BaseService = require('./base.service')
const Pair = require('../../models/pair.model')
const { Decimal } = require('decimal.js')
const config = require('config')

class PairService extends BaseService {
    constructor(ethersService, getPoolDataAbi) {
        super(Pair);
        this.ethersService = ethersService
        this.getPoolDataAbi = getPoolDataAbi
        this.getPoolDataContract = config.get('POOL_DATA_CONTRACT')
    }

    async #updatePairsState(poolAddresses) {
        const params = {
            abi: this.getPoolDataAbi,
            contractAddress: this.getPoolDataContract,
            poolAddresses: poolAddresses
        }
        const result = await this.ethersService.poolsState(params);
        const updatePromises = result.map((res, index) => {
            const sqrtPrice_x96 = new Decimal(res[2].toString());
            const sqrtPrice = sqrtPrice_x96.div(new Decimal(2).pow(new Decimal(96)));
            const price = sqrtPrice.sqrt();
            return super.updateOneByFilter(
                { pool: poolAddresses[index] },
                { price: price.toNumber(), liquidity: res[0].toString() }
            );
        });
        const updatedPairs = await Promise.all(updatePromises);
        return updatedPairs;
    }


    async showRoutes(params) {
        const { token0, token1 } = params
        const directRoutes = await super.findAllByFilter({ $and: [{ "token0.address": token0 }, { "token1.address": token1 }] })
        const token0DirectRoutes = await super.findAllByFilter({
            $or: [
                { "token0.address": token0 },
                { "token1.address": token0 }
            ]
        })
        const token0DirectRoutes_Updated = await this.#updatePairsState(token0DirectRoutes.map(route => route.pool))
        token0DirectRoutes_Updated.map(route => {
            if (route.token1.address === token0) {
                const replace = route.token0.address
                route.token0.address = route.token1.address
                route.token1.address = replace
            }
            return route
        })
        const token1DirectRoutes = await super.findAllByFilter({
            $or: [
                { "token0.address": token1 },
                { "token1.address": token1 }
            ]
        })
        const token1DirectRoutes_Updated = await this.#updatePairsState(token1DirectRoutes.map(route => route.pool))
        token1DirectRoutes_Updated.map(route => {
            if (route.token0.address === token1) {
                const replace = route.token1.address
                route.token1.address = route.token0.address
                route.token0.address = replace
            }
            return route
        })

        const sharedRoutes = [];
        token0DirectRoutes_Updated.forEach(route0 => {
            token1DirectRoutes_Updated.forEach(route1 => {
                if (route0.token1.address === route1.token0.address) {
                    sharedRoutes.push(route0, route1);
                }
            });
        });
        return [...sharedRoutes, ...directRoutes]
    }


    #findPairs(routes, address1, address2) {
        return routes
            .filter(
                entry =>
                    (entry.token0.address === address1 && entry.token1.address === address2) ||
                    (entry.token0.address === address2 && entry.token1.address === address1)

            )
            .map(entry => {
                let price = parseFloat(entry.price);
                let liquidity = parseFloat(entry.liquidity);
                if (entry.token1.address === address1) {
                    price = Math.pow(price, -1);
                }
                // If token0 is not address1, swap token0 and token1
                if (entry.token0.address !== address1) {
                    return {
                        token0: entry.token1.address,
                        fee0: entry.fee,
                        price0: Math.pow(parseFloat(entry.price), -1),
                        liquidity0: liquidity,
                        token1: entry.token0.address,
                        price1: price,
                        liquidity1: liquidity
                    };
                }
                return {
                    token0: entry.token0.address,
                    fee: entry.fee,
                    token1: entry.token1.address,
                    price0: price,
                    liquidity0: liquidity,
                    price1: Math.pow(price, -1),
                    liquidity1: liquidity
                };
            });
    }

    #findIndirectConnections(data, start, end) {
        let results = [];
        const intermediates = data.filter(
            entry => entry.token0.address === start || entry.token1.address === start
        ).map(entry => ({
            intermediate: entry.token0.address === start ? entry.token1.address : entry.token0.address,
            fee0: entry.fee,
            price0: parseFloat(entry.price),
            liquidity0: parseFloat(entry.liquidity)
        }));

        intermediates.forEach(({ intermediate, fee0, price0, liquidity0 }) => {
            if (intermediate === end) return;
            const connectionToEnd = data.find(
                entry =>
                    (entry.token0.address === intermediate && entry.token1.address === end) ||
                    (entry.token0.address === end && entry.token1.address === intermediate)
            )
            if (connectionToEnd) {
                let price1 = parseFloat(connectionToEnd.price);
                let liquidity1 = parseFloat(connectionToEnd.liquidity);
                if (connectionToEnd.token1 === intermediate) {
                    price1 = Math.pow(price1, -1);
                }
                results.push({
                    token0: start,
                    fee0: fee0,
                    price0: price0,
                    liquidity0: liquidity0,
                    token1: intermediate,
                    fee1: connectionToEnd.fee,
                    price1: price1,
                    liquidity1: liquidity1,
                    token2: end
                });
            }
        });

        return results;
    }

    async bestRouteFinder(params) {
        let { token0, token1 } = params
        const hex1 = token0.toLowerCase();
        const hex2 = token1.toLowerCase();
        const bigInt1 = BigInt(hex1);
        const bigInt2 = BigInt(hex2);
        const tmp_token0 = token0
        const tmp_token1 = token1
        bigInt1 > bigInt2 ? (token0 = tmp_token1, token1 = tmp_token0) : null;
        const showRoutesFounded = await this.showRoutes({ token0: token0, token1: token1 })
        const routes = this.#findPairs(showRoutesFounded, token0, token1)
        const indirectRoutes = this.#findIndirectConnections(showRoutesFounded, token0, token1)
        indirectRoutes.forEach((route) => {
            const averageLiquidity = (route.liquidity0 + route.liquidity1) / 2;
            const averagePrice = (route.price0 + route.price1) / 2;
            routes.push({
                token0: route.token0,
                fee: route.fee0,
                token1: route.token2,
                price0: averagePrice,
                liquidity0: averageLiquidity,
                price1: averagePrice,
                liquidity1: averageLiquidity,
                token2: route.token2,
                fee1: route.fee1
            })
        })
        let bestRoute = null;
        routes.forEach((route) => {
            if (
                !bestRoute ||
                (route.price0 < bestRoute.price0 && route.liquidity0 > bestRoute.liquidity0)
            ) {
                bestRoute = route;
            }
        });
        return bestRoute
    }
}

module.exports = PairService