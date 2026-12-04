import { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { Link, useSearchParams } from 'react-router-dom';
import { DIAS } from '../../data/consideraciones';
import { useNovena } from '../../context/NovenaContext';

/** The novena runs from 16 to 24 December: today's day of it (0-8), or null on any other date. */
function todayIndex(now = new Date()) {
    const day = now.getDate();
    return now.getMonth() === 11 && day >= 16 && day <= 24 ? day - 16 : null;
}
const validIndex = (value) => (Number.isInteger(value) && value >= 0 && value < DIAS.length ? value : null);

/** The day to show after the host's day or the link's day changed: the host's wins, and a guest ignores the link. */
function followedDay(at, hostDay, linkDay) {
    if (hostDay !== null && hostDay !== at.host) return hostDay;
    if (linkDay !== null && linkDay !== at.link && hostDay === null) return linkDay;
    return at.day;
}

function DayButton({ dia, selected, today, onSelect }) {
    return (
        <button
            type="button"
            onClick={onSelect}
            aria-pressed={selected}
            className={`relative p-3 rounded-xl shadow-sm border transition-all text-left
                ${selected
                    ? 'bg-christmas-green text-white border-christmas-green shadow-lg'
                    : 'bg-white dark:bg-gray-800 text-green-700 dark:text-green-400 border-green-100 dark:border-gray-700 hover:bg-green-50 dark:hover:bg-gray-700'}`}
        >
            {today && <span className="absolute -top-2 right-2 bg-christmas-gold text-yellow-900 text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full">Hoy</span>}
            <span className="block font-bold text-lg leading-tight">Día {dia.dia}</span>
            <span className={`block text-xs font-semibold ${selected ? 'text-green-100' : 'text-green-600 dark:text-green-500'}`}>{dia.fecha}</span>
            <span className={`hidden sm:block text-sm font-serif truncate mt-1 ${selected ? 'text-green-200' : 'text-gray-500 dark:text-gray-400'}`}>{dia.subtitulo}</span>
        </button>
    );
}

function DayContent({ dia }) {
    return (
        <article id="day-content" className="scroll-mt-24 bg-white dark:bg-gray-800 p-6 md:p-8 rounded-xl shadow-lg border border-gray-100 dark:border-gray-700 min-h-[300px] transition-colors">
            <div key={dia.dia} className="fade-in">
                <div className="flex items-center justify-between gap-4 border-b border-gray-100 dark:border-gray-700 pb-4 mb-4">
                    <div>
                        <p className="text-xs font-bold tracking-wider text-green-600 dark:text-green-400 uppercase">Consideración · {dia.fecha}</p>
                        <h3 className="text-2xl font-bold text-gray-800 dark:text-gray-100 serif">{dia.titulo}</h3>
                    </div>
                    <span className="text-5xl text-christmas-gold opacity-60 font-serif font-bold" aria-hidden="true">{dia.dia}</span>
                </div>
                <h4 className="text-lg font-semibold text-gray-600 dark:text-gray-300 mb-4">{dia.subtitulo}</h4>
                <div className="prayer-text md:text-justify text-gray-700 dark:text-gray-300">
                    {dia.parrafos.map((parrafo, i) => <p key={i} className="mb-4">{parrafo}</p>)}
                </div>
            </div>
        </article>
    );
}

export default function ConsiderationsView() {
    const { mode, role, updateViewData, syncedState } = useNovena();
    const [searchParams, setSearchParams] = useSearchParams();
    const today = todayIndex();

    // The day shown starts as today's (or the first) and then follows two outside sources each time they change:
    // the host's day, for a guest of a group, and the day in the link (?day=). It is kept here because the group
    // context rewrites the link's parameters and drops `day`.
    const isGuest = mode === 'group' && role === 'guest';
    const hostDay = isGuest ? validIndex(syncedState?.viewData?.dayIndex) : null;
    const linkDay = validIndex(Number(searchParams.get('day')) - 1);
    const [at, setAt] = useState({ day: today ?? 0, host: null, link: null });
    if (hostDay !== at.host || linkDay !== at.link) setAt({ day: followedDay(at, hostDay, linkDay), host: hostDay, link: linkDay });
    const current = at.day;

    const selectDay = (index) => {
        setAt({ ...at, day: index });
        setSearchParams((previous) => {
            const next = new URLSearchParams(previous);
            next.set('day', String(index + 1));
            return next;
        });
        if (mode === 'group' && role === 'host') updateViewData({ dayIndex: index });
        document.getElementById('day-content')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    };

    return (
        <div className="fade-in">
            <h2 className="text-2xl md:text-3xl font-bold text-center mb-6 text-christmas-green dark:text-green-400 serif">Consideraciones Diarias</h2>

            <div className="grid grid-cols-3 gap-2 md:gap-3 mb-8" role="group" aria-label="Día de la novena">
                {DIAS.map((dia, index) => (
                    <DayButton key={dia.dia} dia={dia} selected={current === index} today={today === index} onSelect={() => selectDay(index)} />
                ))}
            </div>

            <DayContent dia={DIAS[current]} />

            <div className="mt-8 flex justify-center pb-8">
                <Link to="/virgen" className="group flex items-center bg-christmas-green hover:bg-green-900 text-white px-6 py-3 rounded-full font-semibold transition shadow-md">
                    Ir a la Oración a la Virgen
                    <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" aria-hidden="true" />
                </Link>
            </div>
        </div>
    );
}
