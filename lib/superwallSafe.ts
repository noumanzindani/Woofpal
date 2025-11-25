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
    if (!Superwall || !Superwall.shared) {
      console.warn(`[SafeSuperwall] ${operationName} - Superwall SDK not available`);
      return defaultValue;
    }

    // Execute the operation with timeout protection
    const result = await Promise.race([
      operation(),
      new Promise<T>((_, reject) => 
        setTimeout(() => reject(new Error('Operation timeout')), 10000)
      )
    ]);

    return result;
  } catch (error: any) {
    // Catch ALL errors including C++ exceptions that might not be properly typed
    console.error(`[SafeSuperwall] ${operationName} failed:`, error?.message || String(error));
    
    // Log additional error details for debugging
    if (error?.stack) {
      console.error(`[SafeSuperwall] ${operationName} stack:`, error.stack);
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
    let obj: any = Superwall;
    for (const key of methodPath) {
      if (!obj || typeof obj !== 'object') {
        return false;
      }
      obj = obj[key];
    }
    return typeof obj === 'function';
  } catch {
    return false;
  }
}

/**
 * Safely get Superwall.shared with null checks
 */
export function getSafeSuperwallShared(): any {
  try {
    if (!Superwall || typeof Superwall !== 'object') {
      return null;
    }
    return (Superwall as any).shared || null;
  } catch {
    return null;
  }
}


