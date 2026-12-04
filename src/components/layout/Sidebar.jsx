import { useEffect, useState } from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { Home, Sun, CalendarDays, Heart, Hammer, Sparkles, Star, Music, ChevronLeft, ChevronRight, X } from 'lucide-react';
import ThemeToggle, { EditionToggle } from './ThemeToggle';

const LINKS = [
    { to: '/', label: 'Inicio / Orden', Icon: Home },
    { heading: 'Oraciones diarias' },
    { to: '/todos-dias', label: 'Todos los Días', Icon: Sun },
    { to: '/consideraciones', label: 'Consideraciones', Icon: CalendarDays },
    { to: '/virgen', label: 'A la Virgen', Icon: Heart },
    { to: '/san-jose', label: 'A San José', Icon: Hammer },
    { to: '/gozos', label: 'Gozos', Icon: Sparkles },
    { to: '/nino', label: 'Niño Jesús', Icon: Star },
    { to: '/villancicos', label: 'Villancicos', Icon: Music },
];

/** Text that hides when the desktop sidebar is collapsed (the mobile drawer always shows it). */
const labelClass = (expanded) => `whitespace-nowrap overflow-hidden transition-all duration-300 ${expanded ? 'opacity-100' : 'md:opacity-0 md:w-0'}`;

function NavItem({ item, expanded }) {
    if (item.heading) {
        return <p className={`px-6 pt-5 pb-2 text-xs font-semibold text-green-300 uppercase tracking-wider ${expanded ? '' : 'md:hidden'}`}>{item.heading}</p>;
    }
    const { to, label, Icon } = item;
    return (
        <NavLink
            to={to}
            end={to === '/'}
            title={expanded ? undefined : label}
            aria-label={label}
            className={({ isActive }) => `flex items-center px-6 py-3.5 transition-colors text-lg focus-visible:outline focus-visible:outline-2 focus-visible:outline-yellow-400
                ${isActive ? 'bg-red-700 text-white active font-bold' : 'hover:bg-green-800 text-green-100'}`}
        >
            <Icon className="h-6 w-6 shrink-0" aria-hidden="true" />
            <span className={`ml-3 ${labelClass(expanded)}`}>{label}</span>
        </NavLink>
    );
}

function Settings({ expanded }) {
    const heading = `text-xs font-bold text-green-300 uppercase tracking-wider mb-2 ${expanded ? '' : 'md:hidden'}`;
    return (
        <div className="p-3 border-t border-green-800 bg-green-950 shrink-0 space-y-3">
            <div>
                <p className={heading}>Edición</p>
                <EditionToggle compact={!expanded} />
            </div>
            <div>
                <p className={heading}>Apariencia</p>
                <ThemeToggle compact={!expanded} />
            </div>
        </div>
    );
}

export default function Sidebar({ isOpen, onClose }) {
    const [expanded, setExpanded] = useState(false);
    const { pathname } = useLocation();

    // the mobile drawer closes when a link takes the reader to another page
    useEffect(() => { onClose(); }, [pathname, onClose]);

    return (
        <>
            <div
                className={`fixed inset-0 bg-black/50 z-20 md:hidden transition-opacity duration-300 ${isOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}
                onClick={onClose}
                aria-hidden="true"
            />

            <aside
                className={`fixed md:sticky top-0 h-screen z-30 bg-green-900 text-white flex flex-col transition-all duration-300 border-r-4 border-yellow-500
                    ${isOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'} ${expanded ? 'w-64' : 'w-64 md:w-20'}`}
            >
                <div className="p-4 border-b border-green-800 bg-green-950 flex items-center justify-between h-16 shrink-0">
                    <p className={`sidebar-title text-xl font-bold text-yellow-400 serif truncate ${expanded ? '' : 'md:hidden'}`}>Novena</p>
                    <button type="button" onClick={onClose} aria-label="Cerrar menú" className="md:hidden text-yellow-400 p-1">
                        <X size={24} aria-hidden="true" />
                    </button>
                    <button
                        type="button"
                        onClick={() => setExpanded(!expanded)}
                        aria-expanded={expanded}
                        aria-label={expanded ? 'Contraer menú' : 'Expandir menú'}
                        className="hidden md:block text-yellow-400 hover:text-yellow-200 mx-auto p-1"
                    >
                        {expanded ? <ChevronLeft size={24} aria-hidden="true" /> : <ChevronRight size={24} aria-hidden="true" />}
                    </button>
                </div>

                <nav aria-label="Partes de la novena" className="flex-1 py-2 overflow-y-auto flex flex-col">
                    {LINKS.map((item) => <NavItem key={item.to || item.heading} item={item} expanded={expanded} />)}
                </nav>

                <Settings expanded={expanded} />
            </aside>
        </>
    );
}
