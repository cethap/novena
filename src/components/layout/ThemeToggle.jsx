import { Sun, Moon, Eye, Scissors, Candy } from 'lucide-react';
import { useTheme } from '../../context/ThemeContext';
import { useEdition } from '../../context/EditionContext';
import { EDICIONES } from '../../data/ediciones';

const THEMES = [
    { id: 'normal', label: 'Normal', title: 'Tema normal', Icon: Sun },
    { id: 'night', label: 'Noche', title: 'Modo noche', Icon: Moon },
    { id: 'high-contrast', label: 'Contraste', title: 'Alto contraste', Icon: Eye },
];
const EDITION_ICONS = { papel: Scissors, dulce: Candy };

/** A row of choices where exactly one is on. `compact` stacks them in the collapsed desktop sidebar. */
function Choices({ options, current, onChoose, compact }) {
    return (
        <div className={`flex gap-2 ${compact ? 'md:flex-col md:gap-1' : ''}`}>
            {options.map((option) => <Choice key={option.id} option={option} on={current === option.id} onChoose={onChoose} compact={compact} />)}
        </div>
    );
}

function Choice({ option, on, onChoose, compact }) {
    const { id, label, title, Icon } = option;
    return (
        <button
            type="button"
            onClick={() => onChoose(id)}
            aria-pressed={on}
            aria-label={title}
            title={title}
            className={`flex-1 flex flex-col items-center justify-center gap-1 p-2 rounded-lg border transition-colors text-green-100
                ${on ? 'active bg-red-700 border-yellow-400 font-bold' : 'bg-green-900/50 border-green-800 hover:bg-green-800'}`}
        >
            <Icon className="w-5 h-5" aria-hidden="true" />
            <span className={`text-xs font-semibold ${compact ? 'md:hidden' : ''}`}>{label}</span>
        </button>
    );
}

/** Normal, night or high-contrast colours. */
export default function ThemeToggle({ compact = false }) {
    const { theme, setTheme } = useTheme();
    return <Choices options={THEMES} current={theme} onChoose={setTheme} compact={compact} />;
}

/** This year's cardboard edition or last year's candy edition. */
export function EditionToggle({ compact = false }) {
    const { edicion, setEdicion } = useEdition();
    const options = Object.entries(EDICIONES).map(([id, e]) => ({ id, label: e.nombre, title: `Edición de ${e.nombre.toLowerCase()}: ${e.descripcion.toLowerCase()}`, Icon: EDITION_ICONS[id] }));
    return <Choices options={options} current={edicion} onChoose={setEdicion} compact={compact} />;
}
