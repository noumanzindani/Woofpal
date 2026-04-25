import { Platform } from 'react-native';

let _superwallModule: any = null;
let _moduleLoadAttempted = false;

/**
 * Lazily load the Superwall module. This prevents crashes from importing
 * the native module at the top level before it's registered.
 */
function getSuperwallModule(): any {
  if (_moduleLoadAttempted) return _superwallModule;
  _moduleLoadAttempted = true;

  if (Platform.OS === 'web') {
    console.warn('[SafeSuperwall] Superwall is not supported on web');
    return null;
  }

  try {
    _superwallModule = require('@superwall/react-native-superwall').default;
  } catch (error) {
    console.warn('[SafeSuperwall] Failed to load Superwall module:', error);
    _superwallModule = null;
  }
  return _superwallModule;
}

/**
 * Safely get Superwall.shared — returns null if SDK is unavailable or not configured.
 */
export function getSafeSuperwallShared(): any {
  try {
    const SW = getSuperwallModule();
    if (!SW) return null;
    const shared = SW.shared;
    return shared ?? null;
  } catch {
    return null;
  }
}

/**
 * Check if a method exists on Superwall.shared
 */
export function safeCheckMethod(methodPath: string[]): boolean {
  try {
    const shared = getSafeSuperwallShared();
    if (!shared) return false;

    let obj: any = shared;
    // Skip 'shared' prefix if present
    const keys = methodPath[0] === 'shared' ? methodPath.slice(1) : methodPath;
    for (const key of keys) {
      if (obj == null) return false;
      obj = obj[key];
    }
    return typeof obj === 'function';
  } catch {
    return false;
  }
}

/**
 * Wrap any Superwall async call. Returns defaultValue on failure.
 */
export async function safeSuperwallCall<T>(
  operation: () => Promise<T>,
  operationName: string,
  defaultValue: T
): Promise<T> {
  try {
    const result = await Promise.race([
      operation(),
      new Promise<T>((_, reject) =>
        setTimeout(() => reject(new Error('timeout')), 8000)
      ),
    ]);
    return result;
  } catch (error: any) {
    const msg = error?.message || String(error);
    if (msg.includes('timeout')) {
      console.warn(`[SafeSuperwall] ${operationName} timed out`);
    } else {
      console.warn(`[SafeSuperwall] ${operationName} failed: ${msg}`);
    }
    return defaultValue;
  }
}
