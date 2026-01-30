import React, { useEffect } from 'react';
import './VideoModal.css';

const VideoModal = ({ open, onClose, videoUrl, title }) => {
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
        <div className="vm-overlay" onClick={onClose} role="dialog" aria-modal="true">
            <div className="vm-container" onClick={(e) => e.stopPropagation()}>
                <button className="vm-close" onClick={onClose} aria-label="Close">×</button>
                <div className="vm-iframe-wrap">
                    <iframe
                        title={title || 'video'}
                        src={videoUrl}
                        frameBorder="0"
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                        allowFullScreen
                    />
                </div>
            </div>
        </div>
    );
};

export default VideoModal;
