'use client';

import type React from 'react';
import { cloneElement, isValidElement, useState } from 'react';

import ConfirmDialog from './confirm-dialog';

interface DeleteConfirmationProps {
  onConfirm: () => void;
  title?: string;
  text?: string;
  confirmText?: string;
  cancelText?: string;
  isPending?: boolean;
  trigger: React.ReactElement<{ onClick?: (e: React.MouseEvent) => void }>;
  icon?: 'warning' | 'error' | 'success' | 'info' | 'question';
}

export default function DeleteConfirmation({
  onConfirm,
  title = 'Confirmar exclusão',
  text = 'Tem certeza que deseja excluir este item? Esta ação não pode ser desfeita.',
  confirmText = 'Excluir',
  cancelText = 'Cancelar',
  isPending = false,
  trigger,
  icon = 'warning',
}: DeleteConfirmationProps) {
  const [showConfirmation, setShowConfirmation] = useState(false);

  const handleConfirm = () => {
    onConfirm();
  };

  // Clone the trigger element to add the onClick handler
  const triggerElement = isValidElement(trigger)
    ? cloneElement(trigger, {
        onClick: (e: React.MouseEvent) => {
          if (trigger.props.onClick) {
            trigger.props.onClick(e);
          }
          setShowConfirmation(true);
        },
      })
    : null;

  return (
    <>
      {triggerElement}

      <ConfirmDialog
        title={title}
        text={text}
        icon={icon}
        confirmButtonText={isPending ? 'Excluindo...' : confirmText}
        cancelButtonText={cancelText}
        open={showConfirmation}
        onConfirm={handleConfirm}
        onCancel={() => setShowConfirmation(false)}
        confirmButtonColor="#C62E2E" // Cor destructive
        cancelButtonColor="#33598A" // Cor primary
      />
    </>
  );
}
