const mongoose = require('mongoose');
const Schema = mongoose.Schema;

const geneSchema = new Schema({
  gene_name: { type: String, required: true, index: true },
  comparison: { type: String, required: true, index: true },
  log2_fold_change: { type: Number, required: true },
  p_value_adj: { type: Number, required: true }
}, { collection: 'genes' }); // 指定 collection 名稱

module.exports = mongoose.model('Gene', geneSchema);