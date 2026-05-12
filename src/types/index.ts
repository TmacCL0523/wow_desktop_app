/**
 * 全局类型定义
 */

// 应用信息
export interface AppInfo {
  name: string;
  version: string;
  description: string;
  author: string;
  tauriVersion?: string;
  os?: string;
  arch?: string;
  uptime?: string;
}

// 系统信息
export interface SystemInfo {
  platform: string;
  arch: string;
  osVersion: string;
  hostname: string;
}

// 用户
export interface User {
  id: string;
  username: string;
  email?: string;
  avatar?: string;
  createdAt: string;
  updatedAt: string;
}

// 主题类型
export type Theme = 'light' | 'dark' | 'system';

// 用户偏好设置
export interface UserPreferences {
  theme: Theme;
  language: string;
  notificationsEnabled: boolean;
}

// 窗口设置
export interface WindowSettings {
  width: number;
  height: number;
  maximized: boolean;
  alwaysOnTop: boolean;
}

// 存储设置
export interface StorageSettings {
  autoSave: boolean;
  autoSaveInterval: number;
  backupEnabled: boolean;
}

// 功能开关
export interface FeatureFlags {
  experimentalFeatures: boolean;
  debugMode: boolean;
}

// 应用设置
export interface AppSettings {
  window: WindowSettings;
  storage: StorageSettings;
  features: FeatureFlags;
}

// API 响应
export interface ApiResponse<T = unknown> {
  success: boolean;
  data?: T;
  error?: string;
  message?: string;
}

// 路由元信息
export interface RouteMeta {
  title?: string;
  requiresAuth?: boolean;
  icon?: string;
  hidden?: boolean;
}

// 菜单项
export interface MenuItem {
  name: string;
  path: string;
  icon?: string;
  children?: MenuItem[];
  meta?: RouteMeta;
}
