import { useState } from 'react';
import { Link } from 'react-router-dom';
import { VILLANCICOS } from '../../data/villancicos';
import { useEdition } from '../../context/EditionContext';
import Lamina from '../ui/Lamina';
import VillancicoCard from '../villancicos/VillancicoCard';
import VillancicoPlayer from '../villancicos/VillancicoPlayer';
import { primeSong, releaseSong } from '../villancicos/songAudio';

export default function VillancicosView() {
    const { villancicos: modo } = useEdition();
    const [playing, setPlaying] = useState(null);

    // Always from a tap (a card, «Anterior», «Siguiente»): the tap is what lets the paper stage start the song by itself
    const play = (villancico) => {
        if (modo === 'papel') primeSong(villancico.id);
        setPlaying(villancico);
    };
    const step = (delta) => {
        const index = VILLANCICOS.indexOf(playing);
        play(VILLANCICOS[(index + delta + VILLANCICOS.length) % VILLANCICOS.length]);
    };
    const close = () => {
        releaseSong();
        setPlaying(null);
    };

    return (
        <div className="fade-in">
            <header className="text-center mb-8">
                <Lamina nombre="villancicos" alto={16} className="mx-auto mb-4" />
                <h2 className="text-3xl font-bold text-christmas-red serif">Villancicos Tradicionales</h2>
                <p className="mt-2 text-gray-600 dark:text-gray-300">
                    {modo === 'papel'
                        ? 'Toca «Cantar» y sigue la letra en el pesebre de papel.'
                        : 'Toca «Ver video» para cantar con el video.'}
                </p>
            </header>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {VILLANCICOS.map((villancico) => (
                    <VillancicoCard
                        key={villancico.id}
                        villancico={villancico}
                        onPlay={play}
                        playLabel={modo === 'papel' ? 'Cantar' : 'Ver video'}
                    />
                ))}
            </div>

            <div className="mt-12 text-center pb-8">
                <Link to="/" className="text-gray-500 hover:text-gray-800 dark:text-gray-400 dark:hover:text-gray-200 underline">Volver al Inicio</Link>
            </div>

            {playing && <VillancicoPlayer villancico={playing} modo={modo} onClose={close} onStep={step} />}
        </div>
    );
}
