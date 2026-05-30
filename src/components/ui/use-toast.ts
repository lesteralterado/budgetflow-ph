'use client';

import * as React from 'react';

type ToastProps = {
  id?: string;
  title?: React.ReactNode;
  description?: React.ReactNode;
  action?: {
    label: string;
    onClick: () => void;
  };
};

type ToastsMap = Map<string, ToastProps>;

let count = 0;

function genId() {
  count = (count + 1) % Number.MAX_SAFE_INTEGER;
  return count.toString();
}

const toastState: { toasts: ToastsMap } = {
  toasts: new Map(),
};

const toastListeners: Set<() => void> = new Set();

function dispatch(action: { type: 'ADD_TOAST'; toast: ToastProps } | { type: 'UPDATE_TOAST'; toast: ToastProps } | { type: 'DISMISS_TOAST'; id?: string } | { type: 'REMOVE_TOAST'; id?: string }) {
  switch (action.type) {
    case 'ADD_TOAST':
      const id = action.toast.id || genId();
      toastState.toasts.set(id, { ...action.toast, id });
      break;
    case 'UPDATE_TOAST':
      if (action.toast.id) {
        toastState.toasts.set(action.toast.id, action.toast);
      }
      break;
    case 'DISMISS_TOAST':
      if (action.id) {
        toastState.toasts.delete(action.id);
      } else {
        toastState.toasts.clear();
      }
      break;
    case 'REMOVE_TOAST':
      if (action.id) {
        toastState.toasts.delete(action.id);
      } else {
        toastState.toasts.clear();
      }
      break;
  }

  toastListeners.forEach((listener) => listener());
}

export function useToast() {
  const [toasts, setToasts] = React.useState<ToastProps[]>([]);

  React.useEffect(() => {
    const listener = () => {
      setToasts(Array.from(toastState.toasts.values()));
    };
    toastListeners.add(listener);
    return () => {
      toastListeners.delete(listener);
    };
  }, []);

  return {
    toasts,
    toast: (props: ToastProps) => dispatch({ type: 'ADD_TOAST', toast: props }),
  };
}