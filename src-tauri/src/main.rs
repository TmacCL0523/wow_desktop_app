// Prevents additional console window on Windows in release, DO NOT REMOVE!!
#![cfg_attr(not(debug_assertions), windows_subsystem = "windows")]

mod controllers;
mod models;
mod services;
mod utils;

use services::storage_service::StorageService;
use std::sync::Arc;
use tauri::Manager;

// AppState 用于在 Tauri 命令中共享数据
pub struct AppState {
    pub storage: Arc<StorageService>,
}

fn main() {
    // 初始化日志
    utils::logger::init_logger();

    tauri::Builder::default()
        .plugin(tauri_plugin_shell::init())
        .setup(|app| {
            // 初始化存储服务
            let storage = Arc::new(StorageService::new(app.handle())?);
            
            // 管理应用状态
            app.manage(AppState { storage });
            
            log::info!("应用启动成功");
            Ok(())
        })
        .invoke_handler(tauri::generate_handler![
            // 应用控制命令
            controllers::app_controller::get_app_info,
            controllers::app_controller::get_system_info,
            // 存储服务命令
            services::storage_service::save_data,
            services::storage_service::load_data,
            services::storage_service::delete_data,
            services::storage_service::clear_all_data,
        ])
        .run(tauri::generate_context!())
        .expect("运行应用时发生错误");
}
