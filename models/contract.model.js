const mongoose = require('mongoose');

const contractSchema = new mongoose.Schema({
  lastBlock: { type: Number, default: 0 },
  name: { type: String, required: true, index: true }
});

const Contract = mongoose.model('Contract', contractSchema);
module.exports = Contract;