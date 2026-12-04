import { Play } from 'lucide-react';

function Estrofa({ estrofa }) {
    return (
        <p className={`mb-4 last:mb-0 ${estrofa.coro ? 'pl-3 border-l-4 border-christmas-gold font-semibold italic' : ''}`}>
            {estrofa.coro && <span className="block text-xs not-italic font-bold uppercase tracking-widest text-red-800 dark:text-red-300 mb-1">Coro</span>}
            {estrofa.versos.map((verso, i) => <span key={i} className="block">{verso}</span>)}
        </p>
    );
}

/** One villancico: its title, a button that starts it and its lyric sheet. */
export default function VillancicoCard({ villancico, onPlay, playLabel }) {
    return (
        <section className="bg-white dark:bg-gray-800 p-5 md:p-6 rounded-xl shadow-md border-t-4 border-red-500 transition-colors flex flex-col">
            <div className="flex items-center justify-between gap-3 mb-4">
                <h3 className="text-xl font-bold text-gray-800 dark:text-gray-100">{villancico.titulo}</h3>
                <button
                    type="button"
                    onClick={() => onPlay(villancico)}
                    aria-label={`${playLabel}: ${villancico.titulo}`}
                    className="shrink-0 inline-flex items-center gap-2 bg-christmas-red hover:bg-red-800 text-white font-semibold px-4 py-2 rounded-full shadow transition focus-visible:ring-2 focus-visible:ring-christmas-gold"
                >
                    <Play className="w-4 h-4" fill="currentColor" aria-hidden="true" />
                    {playLabel}
                </button>
            </div>
            <div className="bg-gray-50 dark:bg-gray-900 p-4 rounded text-lg text-gray-700 dark:text-gray-300 leading-relaxed font-serif flex-1">
                {villancico.letra.map((estrofa, i) => <Estrofa key={i} estrofa={estrofa} />)}
            </div>
        </section>
    );
}
