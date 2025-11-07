# scAD-Explorer API 專案 

本專案包含兩個部分：
1.  `1_python_ingestion`: 用於初始化資料庫的 Python 腳本。
2.  `2_node_api`: 提供資料查詢的 Node.js Express API 伺服器。

## 系統需求
* Python 3.8+
* Node.js v18+
* MongoDB (確保其正在您的本地 (localhost:27017) 運行)

---

## 步驟一：(僅需一次) 載入資料到 MongoDB

這一步會執行 Python 腳本，將 `sample_data/` 中的模擬資料匯入 MongoDB。

1.  打開一個新的 Terminal。
2.  移動到 Python 資料夾:
    ```bash
    cd 1_python_ingestion
    ```
3.  (建議) 建立並啟動 Python 虛擬環境:
    ```bash
    python -m venv venv
    source venv/bin/activate  # Mac/Linux
    # .\venv\Scripts\activate   # Windows
    ```
4.  安裝 Python 依賴:
    ```bash
    pip install -r requirements.txt
    ```
5.  執行匯入腳本:
    ```bash
    python ingest_data.py
    ```
6.  **檢查結果:** 您應該會看到 "資料庫初始化完畢！" 的訊息。您可以使用 MongoDB Compass 等工具檢查 `scAD_Explorer` 資料庫中是否已存在 `cells` 和 `genes` 兩個 collections。

---

## 步驟二：啟動 Node.js API 伺服器

這一步會啟動您的 API，使其可以接收外部請求。

1.  打開**第二個** Terminal (保持第一個 Terminal 的 Python 環境或將其關閉)。
2.  移動到 Node.js 資料夾:
    ```bash
    cd 2_node_api
    ```
3.  安裝 Node.js 依賴:
    ```bash
    npm install
    ```
4.  啟動 API 伺服器:
    ```bash
    npm start
    ```
5.  **檢查結果:** 您應該會看到 "API 伺服器正在 http://localhost:3000 上運行"。

---

## 步驟三：測試 API 端點 (Endpoints)

伺服器運行後，您可以打開瀏覽器或使用 Postman/curl 測試以下網址：

* **(測試) 統計細胞數量:**
    `http://localhost:3000/api/cell_types/counts`

* **(測試) 獲取 UMAP 座標 (限制 5 筆):**
    `http://localhost:3000/api/umap_plot?limit=5`

* **(測試) 搜尋 APOE 基因:**
    `http://localhost:3000/api/genes/search?gene=APOE`

* **(測試) 搜尋 AD 微膠細胞 (Microglia) 的標記基因:**
    `http://localhost:3000/api/markers?cell_type=Microglia&diagnosis=AD`