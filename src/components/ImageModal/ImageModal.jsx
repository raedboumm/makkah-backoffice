import React, { useEffect } from 'react';
import './ImageModal.css';

const ImageModal = ({ open, onClose, src, id, isVideo = false }) => {
    useEffect(() => {
        if (!open) return;
        const onKey = (e) => {
            if (e.key === 'Escape') onClose();
        };
        window.addEventListener('keydown', onKey);
        return () => window.removeEventListener('keydown', onKey);
    }, [open, onClose]);

    if (!open) return null;

    return (
        <div className="im-overlay" onClick={onClose} role="dialog" aria-modal="true">
            <div className="im-container" onClick={(e) => e.stopPropagation()}>
                <button className="im-close" onClick={onClose} aria-label="Close">×</button>
                <div className="im-img-wrap">
                    {isVideo ? (
                        <video controls src={src} style={{ maxWidth: '100%', maxHeight: '70vh' }} />
                    ) : (
                        <img src={src} alt={id ? `ID ${id}` : 'image'} />
                    )}
                </div>
               
            </div>
        </div>
    );
};

export default ImageModal;
