import React from 'react';
import ReactDOM from 'react-dom';

const ConfirmModal = ({ isOpen, title, message, onConfirm, onCancel }) => {
    if (!isOpen) return null;

    return ReactDOM.createPortal(
        <>
            <style>
                {`
          @keyframes modalPop {
            0% { opacity: 0; transform: translate(-50%, -50%) scale(0.9); }
            100% { opacity: 1; transform: translate(-50%, -50%) scale(1); }
          }
          @keyframes overlayFade {
            0% { opacity: 0; }
            100% { opacity: 1; }
          }
        `}
            </style>
            <div
                className="fixed inset-0 bg-black/80 z-[9999] backdrop-blur-sm"
                style={{ animation: 'overlayFade 0.2s ease-out forwards' }}
                onClick={onCancel}
            />
            <div
                className="fixed left-1/2 top-1/2 bg-[#282828] p-8 rounded-xl shadow-2xl max-w-md w-full border border-white/10 z-[10000]"
                style={{
                    transform: 'translate(-50%, -50%)',
                    animation: 'modalPop 0.3s cubic-bezier(0.34, 1.56, 0.64, 1) forwards'
                }}
            >
                <h3 className="text-2xl font-bold text-white mb-3 text-center">{title}</h3>
                <p className="text-[#a7a7a7] mb-8 text-center text-base leading-relaxed">{message}</p>
                <div className="flex justify-center gap-4">
                    <button
                        onClick={onCancel}
                        className="px-6 py-3 rounded-full font-bold text-white hover:bg-white/10 transition-colors border border-white/20 min-w-[100px]"
                    >
                        Cancel
                    </button>
                    <button
                        onClick={onConfirm}
                        className="px-6 py-3 rounded-full font-bold bg-[#1ed760] text-black hover:scale-105 transition-transform min-w-[100px]"
                    >
                        Delete
                    </button>
                </div>
            </div>
        </>,
        document.body
    );
};

export default ConfirmModal;
