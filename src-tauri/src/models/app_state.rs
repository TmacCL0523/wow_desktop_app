use serde::{Deserialize, Serialize};

/// 应用信息模型
#[derive(Debug, Clone, Serialize, Deserialize)]
pub struct AppInfo {
    pub name: String,
    pub version: String,
    pub description: String,
    pub author: String,
}

impl Default for AppInfo {
    fn default() -> Self {
        Self {
            name: "Tauri Vue Scaffold".to_string(),
            version: "1.0.0".to_string(),
            description: "Tauri + Vue + Rust 桌面应用脚手架".to_string(),
            author: "Your Name".to_string(),
        }
    }
}

/// 系统信息模型
#[derive(Debug, Clone, Serialize, Deserialize)]
pub struct SystemInfo {
    pub platform: String,
    pub arch: String,
    pub os_version: String,
    pub hostname: String,
}
