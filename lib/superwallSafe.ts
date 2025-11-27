import Superwall from '@superwall/react-native-superwall';

/**
 * Safe wrapper for Superwall native method calls.
 * Catches all possible exceptions (including C++ exceptions) that can crash the app.
 * 
 * The crash logs show unhandled C++ exceptions in React Native TurboModule queue,
 * so we need to wrap ALL native calls with this safety layer.
 */
export async function safeSuperwallCall<T>(
  operation: () => Promise<T>,
  operationName: string,
  defaultValue: T
): Promise<T> {
  try {
    // Check if Superwall is available before attempting any call
    const swShared = getSafeSuperwallShared();
    if (!swShared) {
      console.warn(`[SafeSuperwall] ${operationName} - Superwall SDK not available, returning default value`);
      return defaultValue;
    }

    // Use a shorter timeout for operations (5 seconds instead of 10)
    // This prevents hanging when native calls fail silently
    const timeoutMs = 5000;
    
    // Execute the operation with timeout protection
    const result = await Promise.race([
      operation(),
      new Promise<T>((_, reject) => 
        setTimeout(() => reject(new Error(`Operation timeout after ${timeoutMs}ms`)), timeoutMs)
      )
    ]);

    return result;
  } catch (error: any) {
    // Catch ALL errors including C++ exceptions that might not be properly typed
    // Don't log timeout errors as errors, just as warnings
    if (error?.message?.includes('timeout')) {
      console.warn(`[SafeSuperwall] ${operationName} timed out - SDK may not be properly initialized`);
    } else {
      console.error(`[SafeSuperwall] ${operationName} failed:`, error?.message || String(error));
      
      // Log additional error details for debugging (but not for timeouts)
      if (error?.stack && !error?.message?.includes('timeout')) {
        console.error(`[SafeSuperwall] ${operationName} stack:`, error.stack);
      }
    }
    
    // Return safe default value instead of crashing
    return defaultValue;
  }
}

/**
 * Safely check if a Superwall method exists before calling it
 */
export function safeCheckMethod(methodPath: string[]): boolean {
  try {
    // Start from Superwall, but if first key is 'shared', get shared first
    let obj: any = Superwall;
    
    // If checking for shared methods, get shared first
    if (methodPath[0] === 'shared') {
      obj = getSafeSuperwallShared();
      if (!obj) return false;
      // Skip 'shared' and check the rest
      for (let i = 1; i < methodPath.length; i++) {
        if (!obj || typeof obj !== 'object') {
          return false;
        }
        obj = obj[methodPath[i]];
      }
    } else {
      // Otherwise, traverse from Superwall
      for (const key of methodPath) {
        if (!obj) {
          return false;
        }
        // Handle both object and function/class properties
        if (typeof obj === 'function' || typeof obj === 'object') {
          obj = obj[key];
        } else {
          return false;
        }
      }
    }
    return typeof obj === 'function';
  } catch {
    return false;
  }
}

/**
 * Safely get Superwall.shared with null checks
 * Superwall is a class with a static 'shared' getter
 */
export function getSafeSuperwallShared(): any {
  try {
    if (!Superwall) {
      console.warn('[SafeSuperwall] Superwall module is not available');
      return null;
    }
    
    // Superwall is a class, so it's a function in JavaScript
    // Access the static 'shared' property/getter
    let shared = null;
    
    try {
      // Try to access Superwall.shared (static getter)
      // This might throw if the SDK isn't configured yet
      shared = (Superwall as any).shared;
    } catch (error) {
      // If accessing shared throws, it means SDK isn't configured
      console.warn('[SafeSuperwall] Error accessing Superwall.shared (SDK may not be configured):', error);
      return null;
    }
    
    if (!shared) {
      // Check if Superwall class has the shared property defined
      const hasSharedProperty = 'shared' in Superwall || 
                                Object.getOwnPropertyDescriptor(Superwall, 'shared') !== undefined ||
                                Object.getOwnPropertyDescriptor(Object.getPrototypeOf(Superwall), 'shared') !== undefined;
      
      if (!hasSharedProperty) {
        console.warn('[SafeSuperwall] Superwall.shared property does not exist');
        console.log('[SafeSuperwall] Superwall class properties:', Object.getOwnPropertyNames(Superwall));
        console.log('[SafeSuperwall] Superwall prototype properties:', Object.getOwnPropertyNames(Object.getPrototypeOf(Superwall)));
      } else {
        console.warn('[SafeSuperwall] Superwall.shared exists but is null/undefined (SDK may not be configured)');
      }
      return null;
    }
    
    return shared;
  } catch (error) {
    console.error('[SafeSuperwall] Error getting Superwall.shared:', error);
    return null;
  }
}




