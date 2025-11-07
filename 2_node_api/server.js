const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

// --- 設定 ---
const PORT = process.env.PORT || 3000;
const MONGO_URI = "mongodb://localhost:27017/scAD_Explorer";

// --- 建立 App ---
const app = express();

// --- 中介軟體 (Middleware) ---
app.use(cors()); // 允許跨來源請求
app.use(express.json()); // 解析 JSON body

// --- 連線到 MongoDB ---
mongoose.connect(MONGO_URI)
  .then(() => {
    console.log("成功連線到 MongoDB");
  })
  .catch((err) => {
    console.error("MongoDB 連線失敗", err);
    process.exit(1); // 連線失敗則退出
  });

// --- 路由 (Routes) ---
const apiRoutes = require('./routes/api.routes');
app.use('/api', apiRoutes); // 將所有 /api 開頭的請求導向 api.routes.js

// --- 啟動伺服器 ---
app.listen(PORT, () => {
  console.log(`API 伺服器正在 http://localhost:${PORT} 上運行`);
});