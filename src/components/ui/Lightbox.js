import React, { useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { X } from 'lucide-react';
import { easeOut } from './Reveal';

// Full-screen view of a single image, shown whole (never cropped).
export default function Lightbox({ open, onClose, src, alt }) {
    const closeRef = useRef(null);

    useEffect(() => {
        if (!open) return;
        const onKey = (e) => {
            if (e.key === 'Escape') onClose();
        };
        document.addEventListener('keydown', onKey);
        document.body.style.overflow = 'hidden';
        closeRef.current?.focus({ preventScroll: true });
        return () => {
            document.removeEventListener('keydown', onKey);
            document.body.style.overflow = '';
        };
    }, [open, onClose]);

    return createPortal(
        <AnimatePresence>
            {open && (
                <motion.div
                    role="dialog"
                    aria-modal="true"
                    aria-label={alt}
                    className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-8"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.2, ease: easeOut }}
                >
                    <div className="absolute inset-0 bg-harbour-950/80 backdrop-blur-[2px]" onClick={onClose} />
                    <button
                        ref={closeRef}
                        onClick={onClose}
                        aria-label="Close"
                        className="btn-press absolute right-4 top-4 z-20 flex h-10 w-10 items-center justify-center rounded-full bg-paper-50/90 text-ink shadow-soft transition-colors hover:bg-paper-50"
                    >
                        <X size={18} />
                    </button>
                    <motion.img
                        src={src}
                        alt={alt}
                        className="relative max-h-full max-w-full rounded-[4px] bg-white object-contain shadow-lift"
                        initial={{ opacity: 0, scale: 0.94 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.97 }}
                        transition={{ duration: 0.3, ease: easeOut }}
                    />
                </motion.div>
            )}
        </AnimatePresence>,
        document.body
    );
}
