import { useEffect, useRef, useState } from 'react';
import { X } from 'lucide-react';

/**
 * A modal on the native <dialog>: focus stays inside, Escape closes it, a click on the backdrop closes it,
 * and the page behind does not scroll. `titulo` names it for screen readers.
 */
export default function Modal({ titulo, onClose, children, className = 'max-w-lg', closeClassName = '' }) {
    const ref = useRef(null);
    const [trigger] = useState(() => document.activeElement);   // what opened the dialog gets the focus back

    useEffect(() => {
        const dialog = ref.current;
        if (!dialog.open) dialog.showModal();
        document.body.style.overflow = 'hidden';
        return () => {
            document.body.style.overflow = '';
            if (trigger?.isConnected) trigger.focus();
        };
    }, [trigger]);

    const closeOnBackdrop = (event) => {
        if (event.target === ref.current) onClose();
    };

    return (
        <dialog
            ref={ref}
            aria-label={titulo}
            onClose={onClose}
            onClick={closeOnBackdrop}
            className={`modal w-[calc(100%-1.5rem)] p-0 bg-transparent overflow-visible backdrop:bg-black/75 ${className}`}
        >
            <div className="relative">
                <button
                    type="button"
                    onClick={onClose}
                    aria-label="Cerrar"
                    className={`absolute top-2 right-2 z-10 rounded-full p-2 bg-black/60 text-white hover:bg-black/80 focus-visible:ring-2 focus-visible:ring-christmas-gold ${closeClassName}`}
                >
                    <X className="w-5 h-5" aria-hidden="true" />
                </button>
                {children}
            </div>
        </dialog>
    );
}
