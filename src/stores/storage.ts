import { defineStore } from 'pinia';
import { ref } from 'vue';
import { localStorageUtil } from '@utils/storage';

export const useStorageStore = defineStore('storage', () => {
  const keys = ref<string[]>([]);
  const data = ref<Record<string, string>>({});

  const getAllItems = () => {
    return keys.value.map(key => ({
      key,
      value: data.value[key] || ''
    }));
  };

  const getItem = (key: string) => {
    return data.value[key] || null;
  };

  const setItem = (key: string, value: string) => {
    data.value[key] = value;
    if (!keys.value.includes(key)) {
      keys.value.push(key);
    }
    localStorageUtil.set(key, value);
  };

  const removeItem = (key: string) => {
    delete data.value[key];
    keys.value = keys.value.filter(k => k !== key);
    localStorageUtil.remove(key);
  };

  const clear = () => {
    data.value = {};
    keys.value = [];
    localStorageUtil.clear();
  };

  const refresh = () => {
    loadFromStorage();
  };

  const loadFromStorage = () => {
    const allKeys = localStorageUtil.keys();
    data.value = {};
    keys.value = [];
    allKeys.forEach(key => {
      const value = localStorageUtil.get<string>(key);
      if (value !== null) {
        data.value[key] = value;
        keys.value.push(key);
      }
    });
  };

  return {
    keys,
    data,
    getAllItems,
    getItem,
    setItem,
    removeItem,
    clear,
    refresh,
    loadFromStorage
  };
});