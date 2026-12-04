import { useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, Maximize2, Minimize2 } from 'lucide-react';
import Modal from '../ui/Modal';

/** Where a villancico plays: the paper Bethlehem with karaoke (public/papel) or the YouTube video of the candy edition. */
function sourceOf(villancico, modo) {
    if (modo === 'youtube') return `https://www.youtube-nocookie.com/embed/${villancico.videoId}?autoplay=1&rel=0`;
    return `/papel/index.html?v=${villancico.id}`;
}

/**
 * Whether the player fills the screen, and the switch for it. Where the browser can, the box goes truly full screen
 * (a phone hides its bars); where it cannot (an iPhone), the box still covers the whole window.
 */
function useMaximized(box) {
    const [maximized, setMaximized] = useState(false);

    useEffect(() => {
        // Leaving full screen with Escape or the system's own gesture also brings the player back to its size
        const onChange = () => { if (!document.fullscreenElement) setMaximized(false); };
        document.addEventListener('fullscreenchange', onChange);
        return () => document.removeEventListener('fullscreenchange', onChange);
    }, []);

    const toggle = () => {
        if (maximized && document.fullscreenElement) document.exitFullscreen();
        if (!maximized) box.current.requestFullscreen?.()?.catch(() => {});
        setMaximized(!maximized);
    };
    return [maximized, toggle];
}

const BUTTON = 'inline-flex items-center gap-1 px-3 py-2 rounded-full text-sm font-semibold text-white bg-white/10 hover:bg-white/25 focus-visible:ring-2 focus-visible:ring-christmas-gold';
/** The box and the stage at the dialog's size, and filling the window. */
const SIZES = {
    normal: { box: 'rounded-xl', bar: 'pr-14', stage: 'h-[78vh] md:h-auto md:aspect-video max-h-[84vh]' },
    maximized: { box: 'fixed inset-0 z-20 flex flex-col', bar: '', stage: 'flex-1 min-h-0' },
};

/** The player dialog: one villancico at a time, with buttons to go to the previous and the next one and to fill the screen. */
export default function VillancicoPlayer({ villancico, modo, onClose, onStep }) {
    const box = useRef(null);
    const [maximized, toggleMaximized] = useMaximized(box);
    const size = maximized ? SIZES.maximized : SIZES.normal;
    const SizeIcon = maximized ? Minimize2 : Maximize2;

    return (
        <Modal titulo={villancico.titulo} onClose={onClose} className="max-w-5xl" closeClassName="!top-1.5 !right-1.5">
            <div ref={box} className={`bg-[#161a36] overflow-hidden shadow-2xl ${size.box}`}>
                <div className={`flex items-center justify-between gap-2 px-2 py-1.5 ${size.bar}`}>
                    <button type="button" onClick={() => onStep(-1)} aria-label="Villancico anterior" className={BUTTON}>
                        <ChevronLeft className="w-4 h-4" aria-hidden="true" /> <span className="hidden sm:inline">Anterior</span>
                    </button>
                    <p className="text-white font-serif font-bold truncate">{villancico.titulo}</p>
                    <div className="flex items-center gap-2">
                        <button type="button" onClick={() => onStep(1)} aria-label="Villancico siguiente" className={BUTTON}>
                            <span className="hidden sm:inline">Siguiente</span> <ChevronRight className="w-4 h-4" aria-hidden="true" />
                        </button>
                        <button
                            type="button"
                            onClick={toggleMaximized}
                            aria-label={maximized ? 'Volver al tamaño normal' : 'Ampliar a pantalla completa'}
                            aria-pressed={maximized}
                            className={BUTTON}
                        >
                            <SizeIcon className="w-4 h-4" aria-hidden="true" />
                            <span className="hidden sm:inline">{maximized ? 'Reducir' : 'Ampliar'}</span>
                        </button>
                    </div>
                </div>
                <iframe
                    key={villancico.id}
                    src={sourceOf(villancico, modo)}
                    title={`Villancico: ${villancico.titulo}`}
                    className={`block w-full border-0 ${size.stage}`}
                    allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
                    allowFullScreen
                />
            </div>
        </Modal>
    );
}
