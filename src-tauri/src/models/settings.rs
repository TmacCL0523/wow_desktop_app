use serde::{Deserialize, Serialize};

/// 应用设置模型
#[derive(Debug, Clone, Serialize, Deserialize)]
pub struct AppSettings {
    pub window: WindowSettings,
    pub storage: StorageSettings,
    pub features: FeatureFlags,
}

impl Default for AppSettings {
    fn default() -> Self {
        Self {
            window: WindowSettings::default(),
            storage: StorageSettings::default(),
            features: FeatureFlags::default(),
        }
    }
}

#[derive(Debug, Clone, Serialize, Deserialize)]
pub struct WindowSettings {
    pub width: u32,
    pub height: u32,
    pub maximized: bool,
    pub always_on_top: bool,
}

impl Default for WindowSettings {
    fn default() -> Self {
        Self {
            width: 1200,
            height: 800,
            maximized: false,
            always_on_top: false,
        }
    }
}

#[derive(Debug, Clone, Serialize, Deserialize)]
pub struct StorageSettings {
    pub auto_save: bool,
    pub auto_save_interval: u64, // 秒
    pub backup_enabled: bool,
}

impl Default for StorageSettings {
    fn default() -> Self {
        Self {
            auto_save: true,
            auto_save_interval: 300, // 5分钟
            backup_enabled: true,
        }
    }
}

#[derive(Debug, Clone, Serialize, Deserialize)]
pub struct FeatureFlags {
    pub experimental_features: bool,
    pub debug_mode: bool,
}

impl Default for FeatureFlags {
    fn default() -> Self {
        Self {
            experimental_features: false,
            debug_mode: cfg!(debug_assertions),
        }
    }
}
