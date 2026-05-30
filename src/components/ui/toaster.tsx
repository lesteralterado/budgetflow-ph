'use client';

import * as React from 'react';
import * as ToastPrimitives from '@radix-ui/react-toast';
import { ToastProvider, Toast, ToastClose, ToastTitle, ToastDescription } from './toast';
import { useToast } from './use-toast';

export function Toaster() {
  const { toasts } = useToast();

  return (
    <ToastProvider>
      {toasts.map(({ id, title, description, ...props }) => (
        <Toast key={id} {...props}>
          <div className="grid gap-1">
            {title && <ToastTitle>{title}</ToastTitle>}
            {description && <ToastDescription>{description}</ToastDescription>}
          </div>
          <ToastClose />
        </Toast>
      ))}
      <ToastPrimitives.Viewport className="fixed bottom-0 right-0 z-100 flex max-w-[100vw] flex-col gap-2 p-4 sm:max-w-sm" />
    </ToastProvider>
  );
}