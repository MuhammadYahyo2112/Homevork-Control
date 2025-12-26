import React from 'react';
import { AlertTriangle, X } from 'lucide-react';

export default function ConfirmDialog({ 
  isOpen, 
  onClose, 
  onConfirm, 
  title = 'Tasdiqlash', 
  message = 'Rostdan ham davom etmoqchimisiz?',
  confirmText = 'Ha',
  cancelText = 'Yo\'q',
  type = 'danger'
}) {
  if (!isOpen) return null;

  const colors = {
    danger: 'from-red-500 to-red-700',
    warning: 'from-yellow-500 to-yellow-700',
    info: 'from-blue-500 to-blue-700'
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50 animate-fade-in">
      <div className="relative w-full max-w-md rounded-lg gradient-modal p-6 shadow-lg">
        <div className="p-6">
          <div className="flex items-start justify-between mb-4">
            <div className={`p-3 rounded-full bg-gradient-to-br ${colors[type]} bg-opacity-10`}>
              <AlertTriangle className="text-red-500" size={32} />
            </div>
            <button
              onClick={onClose}
              className="text-gray-400 hover:text-gray-600 transition-colors"
            >
              <X size={24} />
            </button>
          </div>
          
          <h3 className="text-2xl font-bold text-gray-800 mb-2">{title}</h3>
          <p className="text-gray-600 mb-6">{message}</p>
          
          <div className="flex gap-3">
            <button
              onClick={onConfirm}
              className={`flex-1 bg-gradient-to-r ${colors[type]} text-white font-bold py-3 rounded-lg hover:shadow-lg transition-all transform hover:scale-105`}
            >
              {confirmText}
            </button>
            <button
              onClick={onClose}
              className="flex-1 bg-gray-200 text-gray-800 font-bold py-3 rounded-lg hover:bg-gray-300 transition-all"
            >
              {cancelText}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
