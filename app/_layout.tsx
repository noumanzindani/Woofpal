import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Stack, useRouter, useSegments } from "expo-router";
import * as SplashScreen from "expo-splash-screen";
import React, { useEffect, useState } from "react";
import { StyleSheet, View, Text, AppState } from "react-native";
import { GestureHandlerRootView } from "react-native-gesture-handler";

// Increase max listeners to prevent memory leak warnings
// This is needed because Superwall SDK and other services use EventEmitters
try {
  const { EventEmitter } = require('events');
  if (EventEmitter && EventEmitter.defaultMaxListeners !== undefined) {
    EventEmitter.defaultMaxListeners = 20;
  }
} catch (e) {
  // EventEmitter might not be available in React Native, that's okay
}
import { PetStoreProvider, usePetStore } from "@/hooks/usePetStore";
import { NavTransitionProvider } from "@/hooks/useNavTransition";
import { KnowledgeStoreProvider, useKnowledgeStore } from "@/hooks/useKnowledgeStore";
import { LocalizationProvider, useLocalization } from "@/hooks/useLocalization";
import { CalendarProvider, useCalendar } from "@/hooks/useCalendarStore";
import { AuthProvider, useAuth } from "@/hooks/useAuthStore";
import { trpc, trpcClient } from "@/lib/trpc";
import AsyncStorage from '@react-native-async-storage/async-storage';
import { superwallService } from "@/lib/superwall";
import { notificationService } from "@/lib/notifications";
import { userService } from "@/lib/userService";
import { syncSuperwallIdentityGuard, isSuperwallIdentitySet, resetSuperwallIdentityFlag } from "@/lib/superwallIdentity";
import { facebookService } from "@/lib/facebookService";

SplashScreen.preventAutoHideAsync();

const queryClient = new QueryClient();

function RootLayoutNav() {
  return (
    <Stack screenOptions={{ headerShown: false, contentStyle: { backgroundColor: "#fff4d6" } }}>
      <Stack.Screen name="language-selection" options={{ headerShown: false }} />
      <Stack.Screen name="auth/welcome" options={{ headerShown: false }} />
      <Stack.Screen name="auth/login" options={{ headerShown: false }} />
      <Stack.Screen name="auth/signup" options={{ headerShown: false }} />
      <Stack.Screen name="questionnaire" options={{ headerShown: false }} />
      <Stack.Screen name="subscription-inactive" options={{ headerShown: false }} />
      <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
      <Stack.Screen name="checkpoint/[id]" options={{ headerShown: false }} />
      <Stack.Screen name="program/[id]" options={{ headerShown: false }} />
      <Stack.Screen name="command/[id]" options={{ headerShown: false }} />
      <Stack.Screen name="game/[id]" options={{ headerShown: false }} />
      <Stack.Screen name="problem/[id]" options={{ headerShown: false }} />
      <Stack.Screen name="care/[id]" options={{ headerShown: false }} />
      <Stack.Screen name="sources-references" options={{ headerShown: false }} />
      <Stack.Screen name="modal" options={{ presentation: "modal" }} />
    </Stack>
  );
}

const LANGUAGE_SELECTED_KEY = 'language_selected';

function AppContent() {
  const { isLoading: localizationLoading } = useLocalization();
  const { isLoading: petStoreLoading } = usePetStore();
  const { isLoading: knowledgeLoading } = useKnowledgeStore();
  const { loading: calendarLoading } = useCalendar();
  const { isLoading: authLoading, isAuthenticated, user, updateSubscription, logout } = useAuth();
  const [isReady, setIsReady] = useState(false);
  const [forceReady, setForceReady] = useState(false);
  const [languageSelected, setLanguageSelected] = useState<boolean | null>(null);
  const [superwallIdentitySet, setSuperwallIdentitySet] = useState(false);
  const router = useRouter();
  const segments = useSegments();

  const isLoading = localizationLoading || petStoreLoading || knowledgeLoading || calendarLoading || authLoading;

        useEffect(() => {
          const initializeApp = async () => {
            try {
              // Initialize Superwall
              await superwallService.initialize();
              console.log('[AppContent] Superwall initialized');
              
              // Initialize Notifications
              await notificationService.initialize();
              console.log('[AppContent] Notifications initialized');
              
              // Initialize Facebook SDK
              await facebookService.initialize();
              console.log('[AppContent] Facebook SDK initialized');
            } catch (error) {
              console.error('[AppContent] Failed to initialize services:', error);
            }

      // Check language selection
      try {
        const selected = await AsyncStorage.getItem(LANGUAGE_SELECTED_KEY);
        console.log('[AppContent] Language selected:', selected);
        setLanguageSelected(selected === 'true');
      } catch (error) {
        console.log('[AppContent] Error checking language selection:', error);
        setLanguageSelected(false);
      }
    };

    initializeApp();

    const interval = setInterval(async () => {
      try {
        const selected = await AsyncStorage.getItem(LANGUAGE_SELECTED_KEY);
        setLanguageSelected(selected === 'true');
      } catch (error) {
        console.log('[AppContent] Error checking language selection:', error);
        setLanguageSelected(false);
      }
    }, 500);

    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    if (!isLoading && !isReady && languageSelected !== null) {
      setIsReady(true);
      SplashScreen.hideAsync();
    }
  }, [isLoading, isReady, languageSelected]);

  useEffect(() => {
    const timeout = setTimeout(() => {
      if (!isReady) {
        console.log('[AppContent] Force ready after timeout');
        setForceReady(true);
        SplashScreen.hideAsync();
      }
    }, 5000);

    return () => clearTimeout(timeout);
  }, [isReady]);

  // Subscription status polling effect
  useEffect(() => {
    if (!isAuthenticated || !user) {
      return;
    }

    console.log('[AppContent] Starting subscription status polling for user:', user.id);
    
    const handleSubscriptionStatusChange = (status: 'active' | 'inactive') => {
      console.log('[AppContent] Subscription status changed:', status);
      
      // Only update if the status is different from current user status
      if (status === 'inactive' && user?.hasActiveSubscription) {
        // User lost subscription, update auth store and redirect to locked page
        console.log('[AppContent] User subscription expired, updating auth store and redirecting to locked page');
        
        // Update the local auth store to reflect the inactive subscription
        updateSubscription(false);
        
        // Redirect to subscription page without logging out
        console.log('[AppContent] Redirecting to subscription page due to inactive subscription');
        router.replace('/subscription-inactive');
      } else if (status === 'active' && !user?.hasActiveSubscription) {
        // User gained subscription, update auth store
        console.log('[AppContent] User subscription activated, updating auth store');
        updateSubscription(true);
      } else {
        console.log('[AppContent] Subscription status unchanged, no action needed');
      }
    };

    // Start polling subscription status
    userService.startSubscriptionPolling(handleSubscriptionStatusChange);
    
    // Initial subscription check is handled by the polling system

    // Add app state change listener to check subscription when app comes to foreground
    const handleAppStateChange = (nextAppState: string) => {
      if (nextAppState === 'active' && isAuthenticated && user) {
        console.log('[AppContent] App came to foreground, checking subscription status');
        // Check subscription status immediately when app becomes active
        userService.getSubscriptionStatus().then((status) => {
          if (status === 'inactive' && user?.hasActiveSubscription) {
            console.log('[AppContent] Subscription is inactive on app focus, redirecting to subscription page');
            // Redirect to subscription page without logging out
            console.log('[AppContent] Redirecting to subscription page due to inactive subscription on app focus');
            router.replace('/subscription-inactive');
          }
        });
      }
    };

    const subscription = AppState.addEventListener('change', handleAppStateChange);

    // Add aggressive subscription checking every 30 seconds
    const aggressiveCheckInterval = setInterval(async () => {
      if (isAuthenticated && user) {
        console.log('[AppContent] Running aggressive subscription check');
        try {
          const currentStatus = await userService.getSubscriptionStatus();
          if (currentStatus === 'inactive' && user?.hasActiveSubscription) {
            console.log('[AppContent] Aggressive check: subscription is inactive, redirecting to subscription page');
            // Redirect to subscription page without logging out
            console.log('[AppContent] Redirecting to subscription page due to aggressive subscription check');
            router.replace('/subscription-inactive');
          }
        } catch (error) {
          console.error('[AppContent] Error in aggressive subscription check:', error);
        }
      }
    }, 30000); // Check every 30 seconds

    // Cleanup on unmount
    return () => {
      console.log('[AppContent] Stopping subscription status polling');
      userService.stopSubscriptionPolling();
      subscription?.remove();
      clearInterval(aggressiveCheckInterval);
    };
  }, [isAuthenticated, user, router]);

  // Superwall identity synchronization effect
  useEffect(() => {
    if (isAuthenticated && user?.id && !superwallIdentitySet) {
      console.log('[AppContent] Syncing Superwall identity for user:', user.id);
      // Each user gets their own Superwall identity
      syncSuperwallIdentityGuard(user.id);
      setSuperwallIdentitySet(true);
      
      // Set Facebook user ID for event tracking
      facebookService.setUserId(user.id);
    } else if (!isAuthenticated) {
      console.log('[AppContent] User logged out, resetting Superwall and Facebook identity');
      // Reset Superwall native SDK so the next user starts with a clean slate
      superwallService.reset().catch(error => {
        console.error('[AppContent] Error resetting Superwall on logout:', error);
      });
      resetSuperwallIdentityFlag().catch(error => {
        console.error('[AppContent] Error resetting Superwall identity flag:', error);
      });
      setSuperwallIdentitySet(false);
      facebookService.clearUserId();
    }
  }, [isAuthenticated, user?.id, superwallIdentitySet]);

  useEffect(() => {
    if (!isReady && !forceReady) return;
    if (languageSelected === null) return;

    const inAuthGroup = segments[0] === 'auth';
    const inLanguageSelection = segments[0] === 'language-selection';
    const inTabs = segments[0] === '(tabs)';
    const inSubscriptionInactive = segments[0] === 'subscription-inactive';
    const inQuestionnaire = segments[0] === 'questionnaire';
    const inDetailPage = ['checkpoint', 'program', 'command', 'game', 'problem', 'care', 'sources-references'].includes(segments[0] as string);

    console.log('[AppContent] Navigation check:', {
      languageSelected,
      isAuthenticated,
      hasSubscription: user?.hasActiveSubscription,
      segments,
      inAuthGroup,
      inLanguageSelection,
      inTabs,
      inSubscriptionInactive,
    });
    
    // Debug: Check if user has inactive subscription but is not on subscription page
    // BUT allow users to stay on auth pages to complete signup/paywall flow
    if (isAuthenticated && user && !user?.hasActiveSubscription && !inSubscriptionInactive && !inAuthGroup && !inQuestionnaire) {
      console.log('[AppContent] FORCING redirect to subscription page - user has inactive subscription');
      router.replace('/subscription-inactive');
      return;
    }

    if (!languageSelected) {
      if (!inLanguageSelection) {
        console.log('[AppContent] Redirecting to language selection');
        router.replace('/language-selection');
      }
      return;
    }

    if (!isAuthenticated) {
      if (!inAuthGroup && !inLanguageSelection && !inQuestionnaire) {
        console.log('[AppContent] Redirecting to welcome');
        router.replace('/auth/welcome');
      }
    } else if (isAuthenticated && !user?.hasActiveSubscription) {
      // User is authenticated but has no active subscription - redirect to subscription page
      // BUT allow users to stay on auth pages to complete signup/paywall flow
      if (!inAuthGroup && !inQuestionnaire) {
        console.log('[AppContent] User authenticated but no subscription, redirecting to subscription page');
        router.replace('/subscription-inactive');
      }
    } else if (isAuthenticated && user?.hasActiveSubscription) {
      // User has active subscription, ensure they're not on subscription page
      if (inSubscriptionInactive) {
        console.log('[AppContent] User has active subscription, redirecting to main app');
        router.replace('/(tabs)');
      } else if (!inTabs && !inDetailPage) {
        console.log('[AppContent] Redirecting to tabs');
        router.replace('/(tabs)');
      }
    } else {
      if (!inTabs && !inDetailPage) {
        console.log('[AppContent] Redirecting to tabs');
        router.replace('/(tabs)');
      }
    }
  }, [isAuthenticated, user, segments, isReady, forceReady, languageSelected, router]);

  if ((!isReady && !forceReady) || (isLoading && !forceReady)) {
    return (
      <View style={styles.loadingContainer}>
        <Text style={styles.loadingText}>Loading...</Text>
      </View>
    );
  }

  return (
    <NavTransitionProvider>
      <GestureHandlerRootView style={styles.container}>
        <RootLayoutNav />
      </GestureHandlerRootView>
    </NavTransitionProvider>
  );
}

export default function RootLayout() {
  return (
    <trpc.Provider client={trpcClient} queryClient={queryClient}>
      <QueryClientProvider client={queryClient}>
        <LocalizationProvider>
          <AuthProvider>
            <PetStoreProvider>
              <CalendarProvider>
                <KnowledgeStoreProvider>
                  <AppContent />
                </KnowledgeStoreProvider>
              </CalendarProvider>
            </PetStoreProvider>
          </AuthProvider>
        </LocalizationProvider>
      </QueryClientProvider>
    </trpc.Provider>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff4d6",
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: "#fff4d6",
  },
  loadingText: {
    fontSize: 18,
    color: '#153A2A',
    fontWeight: '600',
  },
});