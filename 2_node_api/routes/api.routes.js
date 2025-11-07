const express = require('express');
const router = express.Router();

const Cell = require('../models/cell.model');
const Gene = require('../models/gene.model');

// --- API 根目錄 (測試用) ---
router.get('/', (req, res) => {
  res.json({ message: '歡迎來到 scAD-Explorer API' });
});

// --- Endpoint 1: 取得 UMAP 座標點 (用於繪圖) ---
// GET /api/umap_plot?limit=1000
router.get('/umap_plot', async (req, res) => {
  try {
    // 警告：在真實專案中，回傳所有細胞(數百萬)會癱瘓伺服器
    // 我們使用 'limit' 進行限制
    const limit = parseInt(req.query.limit) || 1000;
    
    const cells = await Cell.find()
      .limit(limit)
      .select('cell_id cell_type diagnosis umap_1 umap_2'); // 僅選擇必要欄位

    res.json(cells);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// --- Endpoint 2: 查詢特定基因的表現 ---
// GET /api/genes/search?gene=APOE
router.get('/genes/search', async (req, res) => {
  try {
    const geneName = req.query.gene;
    if (!geneName) {
      return res.status(400).json({ error: '必須提供 "gene" 查詢參數' });
    }
    
    // 使用正則表達式 (RegExp) 進行不區分大小寫的搜尋
    const results = await Gene.find({ 
      gene_name: { $regex: new RegExp(`^${geneName}$`, 'i') } 
    });

    if (results.length === 0) {
      return res.status(404).json({ message: `找不到基因: ${geneName}` });
    }
    res.json(results);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// --- Endpoint 3: 查詢特定條件的標記基因 (Markers) ---
// GET /api/markers?cell_type=Microglia&diagnosis=AD
router.get('/markers', async (req, res) => {
  try {
    const { cell_type, diagnosis } = req.query;
    if (!cell_type || !diagnosis) {
      return res.status(400).json({ error: '必須提供 "cell_type" 和 "diagnosis" 查詢參數' });
    }

    // 建立 'comparison' 字串, e.g., "Microglia_AD_vs_Control"
    const comparison_query = `${cell_type}_${diagnosis}_vs_Control`;

    const results = await Gene.find({
      comparison: comparison_query,
      p_value_adj: { $lt: 0.05 } // 僅顯示顯著的基因
    }).sort({ log2_fold_change: -1 }); // 按照 Fold Change 降冪排序

    res.json(results);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// --- Endpoint 4: 統計細胞類型數量 (使用 Aggregation) ---
// GET /api/cell_types/counts
router.get('/cell_types/counts', async (req, res) => {
  try {
    const results = await Cell.aggregate([
      {
        $group: {
          _id: { cell_type: "$cell_type", diagnosis: "$diagnosis" },
          count: { $sum: 1 }
        }
      },
      {
        $sort: { "_id.cell_type": 1, "_id.diagnosis": 1 }
      }
    ]);
    res.json(results);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});


module.exports = router;