import { Menu } from 'lucide-react';

export default function Header({ onMenuClick }) {
    return (
        <header className="bg-red-700 text-white p-4 flex items-center justify-between md:hidden shadow-md z-20 sticky top-0">
            <h1 className="font-bold text-lg serif">Novena de Aguinaldos</h1>
            <button type="button" onClick={onMenuClick} aria-label="Abrir menú" className="p-2 rounded focus-visible:ring-2 focus-visible:ring-white">
                <Menu size={24} aria-hidden="true" />
            </button>
        </header>
    );
}
