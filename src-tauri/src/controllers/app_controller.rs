use crate::models::app_state::{AppInfo, SystemInfo};

/// 获取应用信息
#[tauri::command]
pub fn get_app_info() -> AppInfo {
    AppInfo::default()
}

/// 获取系统信息
#[tauri::command]
pub fn get_system_info() -> SystemInfo {
    SystemInfo {
        platform: std::env::consts::OS.to_string(),
        arch: std::env::consts::ARCH.to_string(),
        os_version: get_os_version(),
        hostname: get_hostname(),
    }
}

fn get_os_version() -> String {
    match std::env::consts::OS {
        "windows" => "Windows 10/11".to_string(),
        "macos" => "macOS".to_string(),
        "linux" => "Linux".to_string(),
        _ => "Unknown".to_string(),
    }
}

fn get_hostname() -> String {
    hostname::get()
        .ok()
        .and_then(|h| h.into_string().ok())
        .unwrap_or_else(|| "unknown".to_string())
}
