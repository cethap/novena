import { useEffect, useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import confetti from 'canvas-confetti';
import { ORACIONES } from '../../data/oraciones';
import Lamina from '../ui/Lamina';
import Bloque from '../prayer/Bloque';
import RezoModal from '../prayer/RezoModal';

const prefersReducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/** One fixed prayer of the novena: its picture, its text and the link to the next step. */
export default function PrayerView({ oracion, nextLink, nextText, borderColor = 'border-red-200' }) {
    const { titulo, imagen, bloques } = ORACIONES[oracion];
    const [rezo, setRezo] = useState(null);

    useEffect(() => {
        if (!prefersReducedMotion()) confetti({ particleCount: 100, spread: 70, origin: { y: 0.6 } });
    }, []);

    return (
        <article className="fade-in max-w-3xl mx-auto">
            <div className={`bg-white/50 dark:bg-gray-800/50 rounded-xl shadow-lg border ${borderColor} dark:border-gray-700 overflow-hidden transition-colors`}>
                <div className="pt-6 px-4">
                    <Lamina nombre={imagen} className="mx-auto" />
                </div>

                <div className="p-5 md:p-8">
                    <h2 className="text-2xl md:text-3xl font-bold text-center mb-6 text-gray-800 dark:text-gray-100 serif">{titulo}</h2>
                    <div className="prayer-text md:text-justify dark:text-gray-300">
                        {bloques.map((bloque, i) => <Bloque key={i} bloque={bloque} onRezo={setRezo} />)}
                    </div>
                </div>
            </div>

            <div className="mt-8 flex justify-center pb-8">
                <Link to={nextLink} className="group flex items-center bg-christmas-green hover:bg-green-900 text-white px-6 py-3 rounded-full font-semibold transition shadow-md">
                    {nextText}
                    <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" aria-hidden="true" />
                </Link>
            </div>

            {rezo && <RezoModal rezo={rezo} onClose={() => setRezo(null)} />}
        </article>
    );
}
