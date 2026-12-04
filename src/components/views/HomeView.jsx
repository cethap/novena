import { useState } from 'react';
import { ArrowRight, Users } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useNovena } from '../../context/NovenaContext';
import { useEdition } from '../../context/EditionContext';
import { EDICIONES, FAMILIA_POR_DEFECTO } from '../../data/ediciones';
import Lamina from '../ui/Lamina';

const PASOS = [
    { to: '/todos-dias', label: 'Oración para Todos los Días' },
    { to: '/consideraciones', label: 'Consideración del Día (1 al 9)' },
    { to: '/virgen', label: 'Oración a la Santísima Virgen' },
    { to: '/san-jose', label: 'Oración a San José' },
    { to: '/gozos', label: 'Gozos (Aspiraciones)' },
    { to: '/nino', label: 'Oración al Niño Jesús' },
    { to: '/villancicos', label: 'Villancicos' },
];
/** The family photo of the candy edition; it is not part of the repository, so it may be missing. */
const FAMILY_PHOTO = '/family-1.png';

function Hero() {
    return (
        <section className="bg-white/50 dark:bg-gray-800/50 p-6 md:p-8 rounded-xl border-2 border-red-100 dark:border-gray-700 shadow-sm transition-colors">
            <Lamina nombre="familia" alto={20} className="mx-auto mb-6" />
            <h2 className="text-3xl md:text-5xl text-christmas-red font-bold mb-3 serif">Novena de Aguinaldos</h2>
            <p className="text-xl text-gray-600 dark:text-gray-300 mb-4 font-serif">Tradición, familia y amor</p>
            <p className="max-w-xl mx-auto text-gray-700 dark:text-gray-300 text-lg mb-6">
                Bienvenidos a esta guía para rezar la Novena en familia. Sigan las oraciones en el orden tradicional, del 16 al 24 de diciembre.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                <Link to="/todos-dias" className="bg-christmas-red hover:bg-red-800 text-white font-bold py-4 px-8 rounded-full text-lg shadow-lg hover:shadow-xl transition-all hover:-translate-y-1 flex items-center gap-2">
                    Iniciar Novena <ArrowRight className="w-5 h-5" aria-hidden="true" />
                </Link>
                <Link to="/lobby" className="bg-white border-2 border-christmas-green text-christmas-green hover:bg-green-50 font-bold py-4 px-8 rounded-full text-lg shadow-md hover:shadow-lg transition-all hover:-translate-y-1 flex items-center gap-2">
                    <Users className="w-5 h-5" aria-hidden="true" /> Modo Grupal
                </Link>
            </div>
        </section>
    );
}

function Steps() {
    return (
        <section className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow border-l-4 border-christmas-green transition-colors text-left">
            <h3 className="font-bold text-xl mb-3 text-christmas-green dark:text-green-400">Orden sugerido</h3>
            <ol className="space-y-1">
                {PASOS.map((paso, i) => (
                    <li key={paso.to}>
                        <Link to={paso.to} className="flex items-center gap-3 rounded-lg px-2 py-2 text-gray-700 dark:text-gray-300 hover:bg-green-50 dark:hover:bg-gray-700 transition-colors">
                            <span className="w-7 h-7 shrink-0 rounded-full bg-christmas-green text-white text-sm font-bold flex items-center justify-center">{i + 1}</span>
                            {paso.label}
                        </Link>
                    </li>
                ))}
            </ol>
        </section>
    );
}

function EditionPicker() {
    const { edicion, setEdicion } = useEdition();
    return (
        <section className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow border-l-4 border-christmas-gold transition-colors text-left">
            <h3 className="font-bold text-xl mb-1 text-gray-800 dark:text-gray-100">Edición</h3>
            <p className="text-sm text-gray-600 dark:text-gray-300 mb-4">Este año la novena es de cartón. Si extrañas la de dulce, puedes volver a ella cuando quieras.</p>
            <div className="grid grid-cols-2 gap-3">
                {Object.entries(EDICIONES).map(([id, e]) => (
                    <button
                        key={id}
                        type="button"
                        onClick={() => setEdicion(id)}
                        aria-pressed={edicion === id}
                        className={`rounded-xl border-2 p-2 text-center transition-colors ${edicion === id ? 'border-christmas-red bg-red-50 dark:bg-red-900/30' : 'border-gray-200 dark:border-gray-600 hover:border-christmas-gold'}`}
                    >
                        <img src={e.imagenes.virgen.src} alt="" loading="lazy" className="w-full h-28 object-cover object-top rounded-lg mb-2" />
                        <span className="block font-bold text-gray-800 dark:text-gray-100">{e.nombre}</span>
                        <span className="block text-xs text-gray-600 dark:text-gray-300">{e.descripcion}</span>
                    </button>
                ))}
            </div>
        </section>
    );
}

/** The family's own picture: the one in the link, or last year's photo in the candy edition when it exists. */
function Dedication() {
    const { customization } = useNovena();
    const { edicion } = useEdition();
    const [missing, setMissing] = useState(null);   // the picture that failed to load, if any
    const familia = customization?.familyName || FAMILIA_POR_DEFECTO;
    const photo = customization?.customImage || (edicion === 'dulce' ? FAMILY_PHOTO : null);

    // without a picture the page's footer already carries the dedication
    if (!photo || missing === photo) return null;

    return (
        <section className="bg-yellow-50 dark:bg-yellow-900/20 p-6 rounded-xl border border-red-100 dark:border-yellow-900/50 text-center shadow-inner">
            <img
                src={photo}
                onError={() => setMissing(photo)}
                className="w-full max-w-md max-h-[400px] mx-auto rounded-lg shadow-md object-cover"
                alt={`Familia ${familia}`}
            />
        </section>
    );
}

export default function HomeView() {
    return (
        <div className="text-center fade-in space-y-6">
            <Hero />
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <Steps />
                <EditionPicker />
            </div>
            <Dedication />
        </div>
    );
}
