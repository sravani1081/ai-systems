// React Hook for AppStore State Binding
import { useState, useEffect } from 'react';
import { AppStore } from '../services/store';

export function useStore() {
  const store = AppStore.getInstance();
  const [, setTick] = useState(0);

  useEffect(() => {
    const unsubscribe = store.subscribe(() => {
      setTick(t => t + 1);
    });
    return unsubscribe;
  }, [store]);

  return store;
}
