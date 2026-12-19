import React from 'react';
import { X } from 'lucide-react';
import { useDialogA11y } from '../../hooks/useDialogA11y';

interface VideoModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const VideoModal: React.FC<VideoModalProps> = ({ isOpen, onClose }) => {
  const dialogRef = useDialogA11y<HTMLDivElement>(isOpen, onClose);

  if (!isOpen) return null;

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-label="FitCore environment demo reel"
        tabIndex={-1}
        className="motion-modal-panel"
        style={{
          maxWidth: '850px',
          width: '100%',
          background: '#040711',
          borderRadius: '20px',
          overflow: 'hidden',
          border: '1px solid rgba(255,255,255,0.15)',
          boxShadow: 'var(--shadow-lg)',
          position: 'relative',
        }}
        onClick={(e) => e.stopPropagation()}
      >
        <div
          style={{
            padding: '1rem 1.5rem',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            borderBottom: '1px solid rgba(255,255,255,0.1)',
          }}
        >
          <div style={{ fontWeight: 700, color: '#fff', fontSize: '0.95rem' }}>
            FitCore — Real Gym Environment Demo Reel
          </div>
          <button
            type="button"
            aria-label="Close video modal"
            onClick={onClose}
            style={{ background: 'none', border: 'none', color: '#fff', cursor: 'pointer' }}
          >
            <X size={20} />
          </button>
        </div>
        <video
          src="/assets/fitcore-reel.mp4"
          preload="metadata"
          autoPlay
          controls
          playsInline
          style={{ width: '100%', maxHeight: '520px', display: 'block' }}
        />
      </div>
    </div>
  );
};
