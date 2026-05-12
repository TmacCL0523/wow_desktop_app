import { defineStore } from 'pinia';
import { ref, computed } from 'vue';
import { invoke } from '@tauri-apps/api/core';
import type { AppInfo, SystemInfo, AppSettings, UserPreferences, Theme } from '../types';
import { localStorageUtil } from '@utils/storage';

// Storage keys
const STORAGE_KEYS = {
  SETTINGS: 'app_settings',
  PREFERENCES: 'user_preferences',
};

// 默认设置
const defaultSettings: AppSettings = {
  window: {
    width: 1200,
    height: 800,
    maximized: false,
    alwaysOnTop: false,
  },
  storage: {
    autoSave: true,
    autoSaveInterval: 300,
    backupEnabled: true,
  },
  features: {
    experimentalFeatures: false,
    debugMode: false,
  },
};

// 默认偏好
const defaultPreferences: UserPreferences = {
  theme: 'system',
  language: 'zh-CN',
  notificationsEnabled: true,
};

export const useAppStore = defineStore('app', () => {
  // State
  const appInfo = ref<AppInfo | null>(null);
  const systemInfo = ref<SystemInfo | null>(null);
  const settings = ref<AppSettings>({ ...defaultSettings });
  const preferences = ref<UserPreferences>({ ...defaultPreferences });
  const isLoading = ref(false);
  const isInitialized = ref(false);
  const autoSave = ref(true);

  // Getters
  const theme = computed(() => preferences.value.theme);
  const language = computed(() => preferences.value.language);
  
  const isDarkMode = computed(() => {
    if (preferences.value.theme === 'system') {
      return window.matchMedia('(prefers-color-scheme: dark)').matches;
    }
    return preferences.value.theme === 'dark';
  });

  // Actions
  /**
   * 初始化应用
   */
  async function initApp() {
    if (isInitialized.value) return;
    
    isLoading.value = true;
    try {
      // 加载本地设置
      loadSettings();
      loadPreferences();
      
      // 获取应用信息（仅在 Tauri 环境下）
      try {
        appInfo.value = await invoke<AppInfo>('get_app_info');
        systemInfo.value = await invoke<SystemInfo>('get_system_info');
      } catch (tauriError) {
        // 在非 Tauri 环境下（如纯浏览器）跳过 Tauri API 调用
        console.log('非 Tauri 环境，跳过系统信息获取');
        appInfo.value = { name: 'WoW职业指南', version: '1.0.0', description: '', author: '' } as AppInfo;
        systemInfo.value = { platform: 'web', arch: 'web', osVersion: 'Browser', hostname: 'localhost' } as SystemInfo;
      }
      
      // 应用主题
      applyTheme();
      
      isInitialized.value = true;
      console.log('应用初始化完成');
    } catch (error) {
      console.error('应用初始化失败:', error);
    } finally {
      isLoading.value = false;
    }
  }

  /**
   * 加载设置
   */
  function loadSettings() {
    const saved = localStorageUtil.get<AppSettings>(STORAGE_KEYS.SETTINGS);
    if (saved) {
      settings.value = { ...defaultSettings, ...saved };
    }
  }

  /**
   * 保存设置
   */
  function saveSettings() {
    localStorageUtil.set(STORAGE_KEYS.SETTINGS, settings.value);
  }

  /**
   * 加载偏好
   */
  function loadPreferences() {
    const saved = localStorageUtil.get<UserPreferences>(STORAGE_KEYS.PREFERENCES);
    if (saved) {
      preferences.value = { ...defaultPreferences, ...saved };
    }
  }

  /**
   * 保存偏好
   */
  function savePreferences() {
    localStorageUtil.set(STORAGE_KEYS.PREFERENCES, preferences.value);
  }

  /**
   * 设置主题
   */
  function setTheme(newTheme: Theme) {
    preferences.value.theme = newTheme;
    savePreferences();
    applyTheme();
  }

  /**
   * 应用主题
   */
  function applyTheme() {
    const isDark = isDarkMode.value;
    document.documentElement.setAttribute('data-theme', isDark ? 'dark' : 'light');
  }

  /**
   * 设置语言
   */
  function setLanguage(lang: string) {
    preferences.value.language = lang;
    savePreferences();
  }

  /**
   * 更新设置
   */
  function updateSettings(newSettings: Partial<AppSettings>) {
    settings.value = { ...settings.value, ...newSettings };
    saveSettings();
  }

  /**
   * 重置设置
   */
  function resetSettings() {
    settings.value = { ...defaultSettings };
    saveSettings();
  }

  /**
   * 重置偏好
   */
  function resetPreferences() {
    preferences.value = { ...defaultPreferences };
    savePreferences();
    applyTheme();
  }

  /**
   * 切换自动保存
   */
  function toggleAutoSave() {
    autoSave.value = !autoSave.value;
  }

  return {
    // State
    appInfo,
    systemInfo,
    settings,
    preferences,
    isLoading,
    isInitialized,
    autoSave,
    
    // Getters
    theme,
    language,
    isDarkMode,
    
    // Actions
    initApp,
    loadSettings,
    saveSettings,
    loadPreferences,
    savePreferences,
    setTheme,
    applyTheme,
    setLanguage,
    updateSettings,
    resetSettings,
    resetPreferences,
    toggleAutoSave,
  };
});
