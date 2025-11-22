'use client';

import { useEffect, useState } from 'react';
import Swal from 'sweetalert2';

// Make sure to install sweetalert2: npm install sweetalert2

interface ConfirmDialogProps {
  title?: string;
  text?: string;
  icon?: 'warning' | 'error' | 'success' | 'info' | 'question';
  showCancelButton?: boolean;
  confirmButtonText?: string;
  cancelButtonText?: string;
  confirmButtonColor?: string;
  cancelButtonColor?: string;
  onConfirm?: () => void;
  onCancel?: () => void;
  open?: boolean;
  disableConfirmButton?: boolean;
  isPending?: boolean;
}

export default function ConfirmDialog({
  title = 'Are you sure?',
  text = "You won't be able to revert this!",
  icon = 'warning',
  showCancelButton = true,
  confirmButtonText = 'Yes, do it!',
  cancelButtonText = 'Cancel',
  confirmButtonColor = '#2B77C0',
  cancelButtonColor = '#C62E2E',
  onConfirm,
  onCancel,
  open = false,
  isPending = false,
}: ConfirmDialogProps) {
  const [isOpen, setIsOpen] = useState(open);

  useEffect(() => {
    setIsOpen(open);
  }, [open]);

  useEffect(() => {
    if (isOpen) {
      const showAlert = async () => {
        const result = await Swal.fire({
          title,
          text,
          icon,
          showCancelButton,
          confirmButtonColor,
          cancelButtonColor,
          confirmButtonText,
          cancelButtonText,
          reverseButtons: true,
          allowOutsideClick: !isPending,
          allowEscapeKey: !isPending,
          showLoaderOnConfirm: isPending,
          preConfirm: isPending
            ? () => {
              return new Promise(resolve => {
                // This keeps the button in loading state
                // The actual action is handled by onConfirm
                resolve(true);
              });
            }
            : undefined,
        });

        if (result.isConfirmed) {
          onConfirm?.();
        } else if (result.isDismissed) {
          onCancel?.();
        }

        setIsOpen(false);
      };

      showAlert();
    }
  }, [isOpen, title, text, icon, showCancelButton, confirmButtonColor, cancelButtonColor, confirmButtonText, cancelButtonText, onConfirm, onCancel, isPending]);

  return null; // This component doesn't render anything
}
