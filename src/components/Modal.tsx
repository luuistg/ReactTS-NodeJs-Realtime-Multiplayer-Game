import React from 'react';

interface ModalProps {
  open: boolean;
  message: string;
  onClose: () => void;
  children?: React.ReactNode;
}

const Modal: React.FC<ModalProps & { children?: React.ReactNode }> = ({ open, message, onClose, children }) => {
  if (!open) return null;
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40">
      <div className="bg-white rounded-xl p-8 shadow-xl flex flex-col items-center">
        {message && <span className="text-lg text-gray-800 mb-6">{message}</span>}
        {children}
        <button
          onClick={onClose}
          className="mt-4 py-2 px-6 bg-gray-500 text-white rounded-lg hover:bg-red-600 font-semibold"
        >
          Cerrar
        </button>
      </div>
    </div>
  );
};

export default Modal;