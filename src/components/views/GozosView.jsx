import { useState } from 'react';
import { ArrowLeft, ArrowRight, HelpCircle, Lightbulb } from 'lucide-react';
import { Link } from 'react-router-dom';
import { GOZOS } from '../../data/gozos';
import { useNovena } from '../../context/NovenaContext';
import Lamina from '../ui/Lamina';

const TOTAL = GOZOS.estrofas.length;
const clamp = (index) => Math.min(TOTAL - 1, Math.max(0, Number(index) || 0));
/**
 * The chorus changes from one gozo to the next: the short one about seven times out of ten. The draw depends only on
 * the visit's seed and the gozo, so going back shows the same chorus again.
 */
function coroFor(seed, index) {
    const x = Math.sin((seed + index) * 12.9898) * 43758.5453;
    return x - Math.floor(x) < 0.7 ? GOZOS.coro[0] : GOZOS.coro[GOZOS.coro.length - 1];
}

function Coro({ texto }) {
    return (
        <div className="bg-red-100 dark:bg-red-900/30 p-4 rounded-lg text-center mb-6 border border-red-200 dark:border-red-800 shadow-sm transition-colors min-h-[100px] flex items-center justify-center">
            <div>
                <span className="text-xs font-bold text-red-800 dark:text-red-300 uppercase tracking-widest block mb-2">Coro (todos)</span>
                <p className="text-red-900 dark:text-red-200 font-bold text-lg italic leading-tight whitespace-pre-line">«{texto}»</p>
            </div>
        </div>
    );
}

function Significado({ texto }) {
    const [open, setOpen] = useState(false);
    return (
        <>
            {open && (
                <div className="bg-yellow-50 dark:bg-yellow-900/20 p-4 rounded-lg border border-yellow-200 dark:border-yellow-700 text-base text-gray-700 dark:text-gray-300 italic mb-4 text-left fade-in">
                    <span className="font-bold text-yellow-700 dark:text-yellow-500 not-italic flex items-center gap-1 mb-1">
                        <Lightbulb className="w-4 h-4" aria-hidden="true" /> Significado
                    </span>
                    {texto}
                </div>
            )}
            <button
                type="button"
                onClick={() => setOpen(!open)}
                aria-expanded={open}
                className="text-sm flex items-center justify-center mx-auto text-green-700 dark:text-green-400 hover:text-green-900 dark:hover:text-green-300 font-semibold bg-green-100 dark:bg-green-900/30 hover:bg-green-200 px-4 py-2 rounded-full transition"
            >
                <HelpCircle className="w-4 h-4 mr-1" aria-hidden="true" />
                {open ? 'Ocultar significado' : 'Ver significado'}
            </button>
        </>
    );
}

function Controls({ index, onStep }) {
    const round = 'p-3 rounded-full transition focus-visible:ring-2 focus-visible:ring-christmas-gold';
    const isLast = index === TOTAL - 1;
    return (
        <div className="flex items-center justify-between mt-8 px-4">
            <button type="button" onClick={() => onStep(-1)} disabled={index === 0} aria-label="Gozo anterior"
                className={`${round} bg-gray-200 dark:bg-gray-700 hover:bg-gray-300 dark:hover:bg-gray-600 text-gray-700 dark:text-gray-200 disabled:opacity-50 disabled:cursor-not-allowed`}>
                <ArrowLeft className="w-6 h-6" aria-hidden="true" />
            </button>
            <span className="text-gray-600 dark:text-gray-400 font-semibold" aria-live="polite">{index + 1} / {TOTAL}</span>
            {isLast ? (
                <Link to="/nino" className="px-5 py-3 rounded-full bg-christmas-green hover:bg-green-900 text-white font-semibold shadow-lg transition flex items-center gap-2">
                    Oración al Niño <ArrowRight className="w-5 h-5" aria-hidden="true" />
                </Link>
            ) : (
                <button type="button" onClick={() => onStep(1)} aria-label="Gozo siguiente" className={`${round} bg-christmas-green hover:bg-green-900 text-white shadow-lg`}>
                    <ArrowRight className="w-6 h-6" aria-hidden="true" />
                </button>
            )}
        </div>
    );
}

export default function GozosView() {
    const { mode, role, updateViewData, syncedState } = useNovena();
    const [at, setAt] = useState({ index: 0, host: undefined });
    const [seed] = useState(() => Math.random());

    // in a group, a guest jumps to the host's gozo each time the host moves, and may browse freely in between
    const hostIndex = mode === 'group' && role === 'guest' ? syncedState?.viewData?.gozoIndex : undefined;
    if (hostIndex !== undefined && hostIndex !== at.host) setAt({ index: clamp(hostIndex), host: hostIndex });
    const { index } = at;
    const gozo = GOZOS.estrofas[index];

    const step = (delta) => {
        const next = clamp(index + delta);
        setAt({ ...at, index: next });
        if (mode === 'group' && role === 'host') updateViewData({ gozoIndex: next });
    };

    return (
        <div className="fade-in max-w-2xl mx-auto flex flex-col h-full">
            <h2 className="text-3xl font-bold text-center mb-4 text-christmas-red serif">Gozos</h2>
            <Lamina nombre={GOZOS.imagen} alto={13} className="mx-auto mb-6" />
            <Coro texto={coroFor(seed, index)} />

            <div key={index} className="fade-in bg-white dark:bg-gray-800 rounded-xl shadow-xl border-t-8 border-christmas-green text-center relative w-full p-6">
                <span className="absolute top-3 right-3 bg-green-100 dark:bg-gray-900 rounded-full w-9 h-9 flex items-center justify-center text-green-800 dark:text-green-400 font-bold shadow-sm" aria-hidden="true">
                    {index + 1}
                </span>
                <p className="text-2xl md:text-3xl font-serif text-gray-800 dark:text-gray-100 leading-relaxed mb-6 pt-6 min-h-[120px] flex items-center justify-center">
                    {gozo.texto}
                </p>
                <Significado texto={gozo.significado} />
                <p className="text-sm text-gray-500 dark:text-gray-400 mt-3">(Se repite el coro)</p>
            </div>

            <Controls index={index} onStep={step} />

            <div className="mt-8 text-center pb-8">
                <Link to="/nino" className="text-christmas-red hover:text-red-900 dark:text-red-400 dark:hover:text-red-300 font-semibold underline">
                    Finalizar los Gozos e ir a la Oración al Niño
                </Link>
            </div>
        </div>
    );
}
