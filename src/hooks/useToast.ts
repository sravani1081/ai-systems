// Toast Notification State Manager Hook
import { useState, useEffect } from 'react';

export interface ToastMessage {
  id: string;
  type: 'success' | 'error' | 'warning' | 'info';
  title: string;
  message?: string;
}

class ToastManager {
  private static instance: ToastManager;
  private listeners: Set<() => void> = new Set();
  public toasts: ToastMessage[] = [];

  public static getInstance(): ToastManager {
    if (!ToastManager.instance) {
      ToastManager.instance = new ToastManager();
    }
    return ToastManager.instance;
  }

  public subscribe(listener: () => void) {
    this.listeners.add(listener);
    return () => this.listeners.delete(listener);
  }

  public addToast(type: ToastMessage['type'], title: string, message?: string) {
    const id = 'toast-' + Math.random().toString(36).substr(2, 9);
    const item: ToastMessage = { id, type, title, message };
    this.toasts.push(item);
    this.notify();

    setTimeout(() => {
      this.removeToast(id);
    }, 4000);
  }

  public removeToast(id: string) {
    this.toasts = this.toasts.filter(t => t.id !== id);
    this.notify();
  }

  private notify() {
    this.listeners.forEach(fn => fn());
  }
}

export function useToast() {
  const manager = ToastManager.getInstance();
  const [, setTick] = useState(0);

  useEffect(() => {
    const unsub = manager.subscribe(() => setTick(t => t + 1));
    return () => { unsub(); };
  }, [manager]);

  return {
    toasts: manager.toasts,
    toast: (type: ToastMessage['type'], title: string, message?: string) => manager.addToast(type, title, message),
    removeToast: (id: string) => manager.removeToast(id),
  };
}
