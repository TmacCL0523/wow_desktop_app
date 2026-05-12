/**
 * Tauri API 服务
 * 封装与 Rust 后端的通信
 */

import { invoke } from '@tauri-apps/api/core';
import type { AppInfo, SystemInfo } from '../types';

/**
 * 应用相关 API
 */
export const appApi = {
  /**
   * 获取应用信息
   */
  getAppInfo(): Promise<AppInfo> {
    return invoke<AppInfo>('get_app_info');
  },

  /**
   * 获取系统信息
   */
  getSystemInfo(): Promise<SystemInfo> {
    return invoke<SystemInfo>('get_system_info');
  },
};

/**
 * 存储相关 API
 */
export const storageApi = {
  /**
   * 保存数据
   */
  saveData<T>(key: string, data: T): Promise<void> {
    return invoke('save_data', { key, data });
  },

  /**
   * 加载数据
   */
  loadData<T>(key: string): Promise<T | null> {
    return invoke<T | null>('load_data', { key });
  },

  /**
   * 删除数据
   */
  deleteData(key: string): Promise<void> {
    return invoke('delete_data', { key });
  },

  /**
   * 清除所有数据
   */
  clearAllData(): Promise<void> {
    return invoke('clear_all_data');
  },
};

// 默认导出
export default {
  app: appApi,
  storage: storageApi,
};
