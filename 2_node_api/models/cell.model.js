const mongoose = require('mongoose');
const Schema = mongoose.Schema;

const cellSchema = new Schema({
  cell_id: { type: String, required: true, index: true },
  patient_id: { type: String, required: true },
  diagnosis: { type: String, required: true, enum: ['AD', 'Control'] },
  cell_type: { type: String, required: true, index: true },
  umap_1: { type: Number, required: true },
  umap_2: { type: Number, required: true }
}, { collection: 'cells' }); // 指定 collection 名稱

module.exports = mongoose.model('Cell', cellSchema);