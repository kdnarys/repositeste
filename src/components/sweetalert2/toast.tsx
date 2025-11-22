'use client';

import Swal from 'sweetalert2';

// Tipos de toast
type ToastType = 'success' | 'error' | 'warning' | 'info' | 'question';

// Interface para as opções do toast
interface ToastOptions {
  title: string;
  timer?: number;
  width?: number | string;
  position?: 'top' | 'top-start' | 'top-end' | 'center' | 'center-start' | 'center-end' | 'bottom' | 'bottom-start' | 'bottom-end';
}

// Configuração padrão do Toast
export const Toast = {
  // Método para criar o toast básico
  fire: (options: ToastOptions & { icon: ToastType }) => {
    const { title, icon, timer = 3000, position = 'top-end' } = options;

    return Swal.mixin({
      toast: true,
      position,
      icon,
      title,
      showConfirmButton: false,
      timer,
      width: options.width,
      timerProgressBar: true,
      didOpen: toast => {
        toast.onmouseenter = Swal.stopTimer;
        toast.onmouseleave = Swal.resumeTimer;
      },
    }).fire();
  },

  // Métodos para cada tipo de toast
  success: (options: ToastOptions) => {
    return Toast.fire({ ...options, icon: 'success' });
  },

  error: (options: ToastOptions) => {
    return Toast.fire({ ...options, icon: 'error' });
  },

  warning: (options: ToastOptions) => {
    return Toast.fire({ ...options, icon: 'warning' });
  },

  info: (options: ToastOptions) => {
    return Toast.fire({ ...options, icon: 'info' });
  },
};
