use serde::{Deserialize, Serialize};
use std::fs;
use std::path::PathBuf;
use tauri::{AppHandle, Manager};

/// 存储服务 - 处理应用数据的持久化
pub struct StorageService {
    app_dir: PathBuf,
}

impl StorageService {
    pub fn new(app_handle: &AppHandle) -> anyhow::Result<Self> {
        let app_dir = app_handle
            .path()
            .app_data_dir()
            .expect("无法获取应用数据目录");
        
        // 确保目录存在
        fs::create_dir_all(&app_dir)?;
        
        Ok(Self { app_dir })
    }

    fn get_file_path(&self, key: &str) -> PathBuf {
        self.app_dir.join(format!("{}.json", key))
    }
}

/// 保存数据
#[tauri::command]
pub async fn save_data(
    state: tauri::State<'_, crate::AppState>,
    key: String,
    data: serde_json::Value,
) -> Result<(), String> {
    let file_path = state.storage.get_file_path(&key);
    
    let json_data = serde_json::to_string_pretty(&data)
        .map_err(|e| format!("序列化数据失败: {}", e))?;
    
    fs::write(&file_path, json_data)
        .map_err(|e| format!("写入文件失败: {}", e))?;
    
    log::info!("数据已保存: {}", key);
    Ok(())
}

/// 加载数据
#[tauri::command]
pub async fn load_data(
    state: tauri::State<'_, crate::AppState>,
    key: String,
) -> Result<Option<serde_json::Value>, String> {
    let file_path = state.storage.get_file_path(&key);
    
    if !file_path.exists() {
        return Ok(None);
    }
    
    let json_data = fs::read_to_string(&file_path)
        .map_err(|e| format!("读取文件失败: {}", e))?;
    
    let data: serde_json::Value = serde_json::from_str(&json_data)
        .map_err(|e| format!("解析JSON失败: {}", e))?;
    
    log::info!("数据已加载: {}", key);
    Ok(Some(data))
}

/// 删除数据
#[tauri::command]
pub async fn delete_data(
    state: tauri::State<'_, crate::AppState>,
    key: String,
) -> Result<(), String> {
    let file_path = state.storage.get_file_path(&key);
    
    if file_path.exists() {
        fs::remove_file(&file_path)
            .map_err(|e| format!("删除文件失败: {}", e))?;
        log::info!("数据已删除: {}", key);
    }
    
    Ok(())
}

/// 清除所有数据
#[tauri::command]
pub async fn clear_all_data(
    state: tauri::State<'_, crate::AppState>,
) -> Result<(), String> {
    let entries = fs::read_dir(&state.storage.app_dir)
        .map_err(|e| format!("读取目录失败: {}", e))?;
    
    for entry in entries {
        if let Ok(entry) = entry {
            let path = entry.path();
            if path.extension().map(|e| e == "json").unwrap_or(false) {
                let _ = fs::remove_file(&path);
            }
        }
    }
    
    log::info!("所有数据已清除");
    Ok(())
}
