import createContextHook from '@nkzw/create-context-hook';
import { useState } from 'react';

export interface NavTransitionState {
  tabIndex: number;
  lastIndex: number;
  setTabIndex: (index: number) => void;
}

export const [NavTransitionProvider, useNavTransition] = createContextHook<NavTransitionState>(() => {
  const [tabIndex, setTabIndexInternal] = useState<number>(0);
  const [lastIndex, setLastIndex] = useState<number>(0);

  const setTabIndex = (index: number) => {
    setLastIndex(tabIndex);
    setTabIndexInternal(index);
    console.log('[NavTransition] setTabIndex', { lastIndex: tabIndex, tabIndex: index });
  };

  return { tabIndex, lastIndex, setTabIndex };
});