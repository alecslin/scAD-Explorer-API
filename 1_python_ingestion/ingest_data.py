import pandas as pd
from pymongo import MongoClient
import os

# --- 設定 ---
MONGO_URI = "mongodb://localhost:27017/"
DB_NAME = "scAD_Explorer"
CELLS_COLLECTION = "cells"
GENES_COLLECTION = "genes"

DATA_DIR = "sample_data"
CELLS_FILE = os.path.join(DATA_DIR, "cells.csv")
GENES_FILE = os.path.join(DATA_DIR, "genes.csv")

def main():
    print(f"開始連線到 MongoDB ({MONGO_URI})...")
    try:
        client = MongoClient(MONGO_URI, serverSelectionTimeoutMS=5000)
        client.server_info() # 測試連線
        print("MongoDB 連線成功！")
    except Exception as e:
        print(f"無法連線到 MongoDB！請確保 MongoDB 正在運行。")
        print(f"錯誤: {e}")
        return

    db = client[DB_NAME]

    # --- 1. 處理 Cells (細胞資料) ---
    print(f"正在讀取 {CELLS_FILE}...")
    cells_df = pd.read_csv(CELLS_FILE)
    
    # 將 DataFrame 轉換為 JSON (dict) 列表
    cells_data = cells_df.to_dict('records')
    
    # 為了確保 UMAP 座標是數字 (float)
    for cell in cells_data:
        cell['umap_1'] = float(cell['umap_1'])
        cell['umap_2'] = float(cell['umap_2'])

    # 清空舊資料並插入新資料
    db[CELLS_COLLECTION].drop()
    print(f"正在插入 {len(cells_data)} 筆細胞資料到 '{CELLS_COLLECTION}'...")
    db[CELLS_COLLECTION].insert_many(cells_data)
    print("細胞資料插入完成。")

    # --- 2. 處理 Genes (基因資料) ---
    print(f"正在讀取 {GENES_FILE}...")
    genes_df = pd.read_csv(GENES_FILE)
    genes_data = genes_df.to_dict('records')

    # 為了確保數字是 float
    for gene in genes_data:
        gene['log2_fold_change'] = float(gene['log2_fold_change'])
        gene['p_value_adj'] = float(gene['p_value_adj'])

    # 清空舊資料並插入新資料
    db[GENES_COLLECTION].drop()
    print(f"正在插入 {len(genes_data)} 筆基因資料到 '{GENES_COLLECTION}'...")
    db[GENES_COLLECTION].insert_many(genes_data)
    print("基因資料插入完成。")

    print("\n資料庫初始化完畢！")
    client.close()

if __name__ == "__main__":
    main()