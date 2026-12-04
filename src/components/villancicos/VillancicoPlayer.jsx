import { ChevronLeft, ChevronRight } from 'lucide-react';
import Modal from '../ui/Modal';

/** Where a villancico plays: the paper Bethlehem with karaoke (public/papel) or the YouTube video of the candy edition. */
function sourceOf(villancico, modo) {
    if (modo === 'youtube') return `https://www.youtube-nocookie.com/embed/${villancico.videoId}?autoplay=1&rel=0`;
    return `/papel/index.html?v=${villancico.id}`;
}

/** The player dialog: one villancico at a time, with buttons to go to the previous and the next one. */
export default function VillancicoPlayer({ villancico, modo, onClose, onStep }) {
    const stepButton = 'inline-flex items-center gap-1 px-3 py-2 rounded-full text-sm font-semibold text-white bg-white/10 hover:bg-white/25 focus-visible:ring-2 focus-visible:ring-christmas-gold';

    return (
        <Modal titulo={villancico.titulo} onClose={onClose} className="max-w-5xl" closeClassName="!top-1.5 !right-1.5">
            <div className="bg-[#161a36] rounded-xl overflow-hidden shadow-2xl">
                <div className="flex items-center justify-between gap-2 px-2 py-1.5 pr-14">
                    <button type="button" onClick={() => onStep(-1)} aria-label="Villancico anterior" className={stepButton}>
                        <ChevronLeft className="w-4 h-4" aria-hidden="true" /> <span className="hidden sm:inline">Anterior</span>
                    </button>
                    <p className="text-white font-serif font-bold truncate">{villancico.titulo}</p>
                    <button type="button" onClick={() => onStep(1)} aria-label="Villancico siguiente" className={stepButton}>
                        <span className="hidden sm:inline">Siguiente</span> <ChevronRight className="w-4 h-4" aria-hidden="true" />
                    </button>
                </div>
                <iframe
                    key={villancico.id}
                    src={sourceOf(villancico, modo)}
                    title={`Villancico: ${villancico.titulo}`}
                    className="block w-full h-[78vh] md:h-auto md:aspect-video max-h-[84vh] border-0"
                    allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
                    allowFullScreen
                />
            </div>
        </Modal>
    );
}
