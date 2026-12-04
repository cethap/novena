import { BookOpen, Hourglass } from 'lucide-react';
import { REZOS } from '../../data/rezos';

/** A rubric such as "Se reza tres veces el {gloria}": each {rezo} becomes a link that opens its text. */
function Rubrica({ texto, onRezo }) {
    const partes = texto.split(/\{(\w+)\}/);

    return (
        <div className="mt-6 rounded-lg border border-yellow-200 dark:border-yellow-700 bg-yellow-50 dark:bg-yellow-900/20 p-4 text-center">
            <p className="text-lg font-semibold text-gray-700 dark:text-gray-200">
                {partes.map((parte, i) => (i % 2 === 0 ? parte : (
                    <button
                        key={i}
                        type="button"
                        onClick={() => onRezo(parte)}
                        className="rezo-link inline font-bold text-christmas-red dark:text-red-300 underline decoration-2 underline-offset-4 hover:text-red-900"
                    >
                        <BookOpen className="inline w-4 h-4 mr-1 align-[-2px]" aria-hidden="true" />
                        {REZOS[parte].nombre}
                    </button>
                )))}
                .
            </p>
            <p className="mt-2 text-sm text-gray-500 dark:text-gray-400">Si no te lo sabes, toca su nombre para ver cómo se reza.</p>
        </div>
    );
}

function Pausa({ texto }) {
    return (
        <p className="my-6 flex items-center justify-center gap-2 rounded-lg bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800 p-4 text-base italic text-green-800 dark:text-green-300 text-center">
            <Hourglass className="w-5 h-5 shrink-0" aria-hidden="true" />
            {texto}
        </p>
    );
}

/** One block of a prayer: a paragraph, a pause or a closing rubric (src/data/oraciones.js). */
export default function Bloque({ bloque, onRezo }) {
    if (bloque.tipo === 'rubrica') return <Rubrica texto={bloque.texto} onRezo={onRezo} />;
    if (bloque.tipo === 'pausa') return <Pausa texto={bloque.texto} />;
    return <p className="mb-4">{bloque.texto}</p>;
}
