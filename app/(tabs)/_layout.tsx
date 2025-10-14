import { Tabs } from "expo-router";
import React, { useEffect } from "react";
import { Map, BookOpen, CheckSquare, Heart, Settings } from "lucide-react-native";
import { LinearGradient } from "expo-linear-gradient";
import { StyleSheet, View, TouchableOpacity, Animated } from "react-native";
import { useLocalization } from "@/hooks/useLocalization";
import { useNavTransition } from "@/hooks/useNavTransition";

const CustomTabBar = ({ state, navigation }: any) => {
  const { setTabIndex } = useNavTransition();

  const getIcon = (routeName: string, focused: boolean) => {
    const color = focused ? '#000000' : '#FFFFFF';
    const size = 24;
    switch (routeName) {
      case 'index':
        return <Map color={color} size={size} />;
      case 'knowledge':
        return <BookOpen color={color} size={size} />;
      case 'tasks':
        return <CheckSquare color={color} size={size} />;
      case 'care':
        return <Heart color={color} size={size} />;
      case 'settings':
        return <Settings color={color} size={size} />;
      default:
        return <Map color={color} size={size} />;
    }
  };

  const scalesRef = React.useRef<Animated.Value[]>([]);
  if (scalesRef.current.length !== state.routes.length) {
    scalesRef.current = state.routes.map((_: any, i: number) => scalesRef.current[i] ?? new Animated.Value(1));
  }

  useEffect(() => {
    setTabIndex(state.index);
    const anim = scalesRef.current[state.index];
    if (anim) {
      Animated.sequence([
        Animated.spring(anim, { toValue: 1.1, useNativeDriver: true }),
        Animated.spring(anim, { toValue: 1, friction: 5, useNativeDriver: true }),
      ]).start();
    }
  }, [state.index, setTabIndex]);

  return (
    <View style={styles.tabBarContainer}>
      <LinearGradient
        colors={["rgba(96, 156, 114, 1)", "rgba(0, 69, 13, 1)"]}
        start={{ x: 0.5, y: 0 }}
        end={{ x: 0.5, y: 1 }}
        style={styles.tabBarGradient}
      >
        <View style={styles.tabBarContent}>
          {state.routes.map((route: any, index: number) => {
            const isFocused = state.index === index;
            const onPress = () => {
              const event = navigation.emit({
                type: 'tabPress',
                target: route.key,
                canPreventDefault: true,
              });
              if (!isFocused && !event.defaultPrevented) {
                setTabIndex(index);
                navigation.navigate(route.name);
              }
            };
            return (
              <TouchableOpacity
                key={route.key}
                onPress={onPress}
                style={styles.tabItem}
              >
                {isFocused ? (
                  <Animated.View style={[styles.activeTabCircle, { transform: [{ scale: scalesRef.current[index] }] }]}>
                    {getIcon(route.name, true)}
                  </Animated.View>
                ) : (
                  <View style={styles.inactiveTab}>
                    {getIcon(route.name, false)}
                  </View>
                )}
              </TouchableOpacity>
            );
          })}
        </View>
      </LinearGradient>
    </View>
  );
};

export default function TabLayout() {
  const localization = useLocalization();
  const { t } = localization || { t: (key: string) => key };
  console.log('[TabLayout] render');

  return (
    <Tabs
      tabBar={(props) => <CustomTabBar {...props} />}
      screenOptions={{
        headerShown: false,
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: t('myJourney'),
          tabBarIcon: ({ color }) => <Map color={color} size={20} />,
        }}
      />
      <Tabs.Screen
        name="knowledge"
        options={{
          title: t('knowledge'),
          tabBarIcon: ({ color }) => <BookOpen color={color} size={20} />,
        }}
      />
      <Tabs.Screen
        name="tasks"
        options={{
          title: t('tasks'),
          tabBarIcon: ({ color }) => <CheckSquare color={color} size={20} />,
        }}
      />
      <Tabs.Screen
        name="care"
        options={{
          title: t('care'),
          tabBarIcon: ({ color }) => <Heart color={color} size={20} />,
        }}
      />
      <Tabs.Screen
        name="settings"
        options={{
          title: t('settings'),
          tabBarIcon: ({ color }) => <Settings color={color} size={20} />,
        }}
      />

    </Tabs>
  );
}

const styles = StyleSheet.create({
  tabBarContainer: {
    position: 'absolute',
    bottom: 30,
    left: 16,
    right: 16,
    height: 64,
    borderRadius: 32,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.2,
    shadowRadius: 16,
    elevation: 12,
  },
  tabBarGradient: {
    flex: 1,
    borderRadius: 32,
    paddingHorizontal: 8,
    paddingVertical: 8,
  },
  tabBarContent: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-around',
  },
  tabItem: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  activeTabCircle: {
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#FFFFFF',
    width: 48,
    height: 48,
    borderRadius: 24,
  },
  inactiveTab: {
    alignItems: 'center',
    justifyContent: 'center',
    padding: 12,
  },
});