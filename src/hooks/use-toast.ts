'use client';

import { useCallback } from 'react';

import { Toast } from '@/components/sweetalert2/toast';

// Interface para as opções do toast
interface ToastOptions {
  title: string;
  timer?: number;
  description?: string;
  width?: number | string;
  position?: 'top' | 'top-start' | 'top-end' | 'center' | 'center-start' | 'center-end' | 'bottom' | 'bottom-start' | 'bottom-end';
}
export function useToast() {
  // Success toast
  const toastSuccess = useCallback((options: ToastOptions) => {
    return Toast.success(options);
  }, []);

  // Error toast
  const toastError = useCallback((options: ToastOptions) => {
    return Toast.error(options);
  }, []);

  // Warning toast
  const toastWarning = useCallback((options: ToastOptions) => {
    return Toast.warning(options);
  }, []);

  // Info toast
  const toastInfo = useCallback((options: ToastOptions) => {
    return Toast.info(options);
  }, []);

  return {
    toastSuccess,
    toastError,
    toastWarning,
    toastInfo,
  };
}

// Conveniências para uso fora de componentes (lib, services, interceptors)
export function toastError(options: ToastOptions) {
  return Toast.error(options);
}
export function toastSuccess(options: ToastOptions) {
  return Toast.success(options);
}
export function toastWarning(options: ToastOptions) {
  return Toast.warning(options);
}
export function toastInfo(options: ToastOptions) {
  return Toast.info(options);
}

// Opcional: objeto agrupado
export const toast = {
  error: toastError,
  success: toastSuccess,
  warning: toastWarning,
  info: toastInfo,
};
