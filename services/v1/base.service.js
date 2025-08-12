class BaseService {
    constructor(model) {
        this.model = model;
    }

    async add(data) {
        const newItem = new this.model(data);
        return await newItem.save();
    }

    async updateOneById(id, update) {
        return await this.model.findByIdAndUpdate(id, update, { new: true })
    }

    async updateOneByFilter(filter, update) {
        return await this.model.findOneAndUpdate(filter, update, { new: true })
    }

    async updateManyByFilter(filter, update) {
        const result = await this.model.updateMany(filter, update);
        return result;
    }

    async deleteById(id) {
        return await this.model.findByIdAndDelete(id);
    }

    async deleteByFilter(filter) {
        return await this.model.findOneAndDelete(filter);
    }

    async findAll() {
        const items = await this.model.find();
        return items;
    }

    async findOneByFilter(filter) {
        const item = await this.model.findOne(filter);
        return item;
    }

    async findOneById(id) {
        const item = await this.model.findById(id);
        return item;
    }

    async findAllByFilter(filter) {
        const items = await this.model.find(filter);
        return items;
    }

    async testBase() {
        console.log('hello 09')
    }
}

module.exports = BaseService;