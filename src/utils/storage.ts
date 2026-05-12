/**
 * 本地存储工具类
 * 提供 localStorage 的封装，支持数据加密、过期时间、类型安全等功能
 */

// 存储项的元数据接口
interface StorageItem<T> {
  value: T;
  expire?: number; // 过期时间戳
  createTime: number;
}

// 存储配置选项
interface StorageOptions {
  expire?: number; // 过期时间（毫秒）
  encrypt?: boolean; // 是否加密（预留）
}

/**
 * LocalStorage 工具类
 */
export class LocalStorageUtil {
  private static instance: LocalStorageUtil;
  private prefix: string = 'app_';

  private constructor() {}

  /**
   * 获取单例实例
   */
  public static getInstance(): LocalStorageUtil {
    if (!LocalStorageUtil.instance) {
      LocalStorageUtil.instance = new LocalStorageUtil();
    }
    return LocalStorageUtil.instance;
  }

  /**
   * 设置存储前缀
   */
  public setPrefix(prefix: string): void {
    this.prefix = prefix;
  }

  /**
   * 获取完整的 key
   */
  private getKey(key: string): string {
    return `${this.prefix}${key}`;
  }

  /**
   * 设置数据
   */
  public set<T>(key: string, value: T, options?: StorageOptions): void {
    try {
      const item: StorageItem<T> = {
        value,
        createTime: Date.now(),
      };

      if (options?.expire) {
        item.expire = Date.now() + options.expire;
      }

      localStorage.setItem(this.getKey(key), JSON.stringify(item));
    } catch (error) {
      console.error('LocalStorage set error:', error);
      throw new Error(`存储数据失败: ${key}`);
    }
  }

  /**
   * 获取数据
   */
  public get<T>(key: string): T | null {
    try {
      const data = localStorage.getItem(this.getKey(key));
      if (!data) return null;

      const item: StorageItem<T> = JSON.parse(data);

      // 检查是否过期
      if (item.expire && Date.now() > item.expire) {
        this.remove(key);
        return null;
      }

      return item.value;
    } catch (error) {
      console.error('LocalStorage get error:', error);
      return null;
    }
  }

  /**
   * 获取数据（带默认值）
   */
  public getOrDefault<T>(key: string, defaultValue: T): T {
    const value = this.get<T>(key);
    return value !== null ? value : defaultValue;
  }

  /**
   * 移除数据
   */
  public remove(key: string): void {
    try {
      localStorage.removeItem(this.getKey(key));
    } catch (error) {
      console.error('LocalStorage remove error:', error);
    }
  }

  /**
   * 清空所有带前缀的数据
   */
  public clear(): void {
    try {
      const keysToRemove: string[] = [];
      for (let i = 0; i < localStorage.length; i++) {
        const key = localStorage.key(i);
        if (key && key.startsWith(this.prefix)) {
          keysToRemove.push(key);
        }
      }
      keysToRemove.forEach((key) => localStorage.removeItem(key));
    } catch (error) {
      console.error('LocalStorage clear error:', error);
    }
  }

  /**
   * 检查 key 是否存在
   */
  public has(key: string): boolean {
    return this.get(key) !== null;
  }

  /**
   * 获取所有 key
   */
  public keys(): string[] {
    const keys: string[] = [];
    for (let i = 0; i < localStorage.length; i++) {
      const key = localStorage.key(i);
      if (key && key.startsWith(this.prefix)) {
        keys.push(key.slice(this.prefix.length));
      }
    }
    return keys;
  }

  /**
   * 获取存储大小（字节）
   */
  public size(): number {
    let size = 0;
    for (let i = 0; i < localStorage.length; i++) {
      const key = localStorage.key(i);
      if (key && key.startsWith(this.prefix)) {
        const value = localStorage.getItem(key) || '';
        size += key.length + value.length;
      }
    }
    return size * 2; // UTF-16 编码，每个字符 2 字节
  }
}

/**
 * SessionStorage 工具类
 */
export class SessionStorageUtil {
  private static instance: SessionStorageUtil;
  private prefix: string = 'session_';

  private constructor() {}

  public static getInstance(): SessionStorageUtil {
    if (!SessionStorageUtil.instance) {
      SessionStorageUtil.instance = new SessionStorageUtil();
    }
    return SessionStorageUtil.instance;
  }

  public setPrefix(prefix: string): void {
    this.prefix = prefix;
  }

  private getKey(key: string): string {
    return `${this.prefix}${key}`;
  }

  public set<T>(key: string, value: T): void {
    try {
      sessionStorage.setItem(this.getKey(key), JSON.stringify(value));
    } catch (error) {
      console.error('SessionStorage set error:', error);
    }
  }

  public get<T>(key: string): T | null {
    try {
      const data = sessionStorage.getItem(this.getKey(key));
      return data ? JSON.parse(data) : null;
    } catch (error) {
      console.error('SessionStorage get error:', error);
      return null;
    }
  }

  public remove(key: string): void {
    sessionStorage.removeItem(this.getKey(key));
  }

  public clear(): void {
    const keysToRemove: string[] = [];
    for (let i = 0; i < sessionStorage.length; i++) {
      const key = sessionStorage.key(i);
      if (key && key.startsWith(this.prefix)) {
        keysToRemove.push(key);
      }
    }
    keysToRemove.forEach((key) => sessionStorage.removeItem(key));
  }
}

// 导出便捷实例
export const localStorageUtil = LocalStorageUtil.getInstance();
export const sessionStorageUtil = SessionStorageUtil.getInstance();

// 默认导出
export default localStorageUtil;
