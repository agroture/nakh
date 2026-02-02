'use client';

import { getToasterConfig } from '@panel/config';
import { useLocale } from 'next-intl';

import { createContext, useContext, useEffect, useState } from 'react';
import toast, { useToasterStore, Toaster } from 'react-hot-toast';

interface ToastContextType {
  toast: typeof toast & {
    setLimit: (limit: number) => void;
  };
}

const ToastContext = createContext<ToastContextType | undefined>(undefined);

interface ToastProviderProps {
  children: React.ReactNode;
}

export function ToastProvider({ children }: ToastProviderProps) {
  const locale = useLocale();
  const { toasts } = useToasterStore();
  const [toastLimit, setToastLimit] = useState<number>(3);

  useEffect(() => {
    toasts
      .filter(t => t.visible)
      .filter((_, i) => i >= toastLimit)
      .forEach(t => toast.dismiss(t.id));
  }, [toastLimit, toasts]);

  const toastWithLimit = Object.assign(toast, {
    setLimit: (limit: number) => {
      if (limit !== toastLimit) {
        setToastLimit(limit);
      }
    },
  });

  return (
    <ToastContext.Provider value={{ toast: toastWithLimit }}>
      <Toaster
        position="bottom-center"
        toastOptions={getToasterConfig(locale)}
      />
      {children}
    </ToastContext.Provider>
  );
}

export function useToast() {
  const context = useContext(ToastContext);
  if (context === undefined) {
    throw new Error('useToast must be used within a ToastProvider');
  }
  return context;
}
