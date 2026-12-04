import { useCallback, useState } from 'react';
import { Outlet } from 'react-router-dom';
import { Check, Share2 } from 'lucide-react';
import Sidebar from './Sidebar';
import Header from './Header';
import SnowEffect from './SnowEffect';
import { useNovena } from '../../context/NovenaContext';
import { FAMILIA_POR_DEFECTO } from '../../data/ediciones';

const LABELS = { copied: '¡Enlace copiado!', failed: 'Comparte el código' };

/** The invitation button of group mode: copies the room's link and says so for a moment. */
function InviteButton({ roomCode }) {
    const [notice, setNotice] = useState(null);   // 'copied' | 'failed' for a moment after a tap
    const copied = notice === 'copied';

    const copyLink = async () => {
        try {
            // the clipboard only exists on a secure page (https or localhost)
            await navigator.clipboard.writeText(`${window.location.origin}/lobby?code=${roomCode}`);
            setNotice('copied');
        } catch {
            setNotice('failed');
        }
        setTimeout(() => setNotice(null), 2500);
    };

    return (
        <button
            type="button"
            onClick={copyLink}
            className="text-xs bg-white text-christmas-green hover:bg-green-100 px-3 py-1 rounded-full transition-colors font-bold flex items-center gap-1"
        >
            {copied ? <Check className="w-3 h-3" aria-hidden="true" /> : <Share2 className="w-3 h-3" aria-hidden="true" />}
            <span aria-live="polite">{LABELS[notice] || 'Invitar'}</span>
        </button>
    );
}

function GroupStatusIndicator() {
    const { mode, role, roomCode, leaveGroup } = useNovena();

    if (mode !== 'group') return null;

    return (
        <div className="bg-christmas-green text-white px-4 py-2 flex items-center justify-between gap-2 shadow-md">
            <div className="flex items-center space-x-2">
                <span className="animate-pulse w-2 h-2 rounded-full bg-red-500 border border-white" aria-hidden="true"></span>
                <span className="font-bold text-sm">
                    {role === 'host' ? 'Transmitiendo' : 'Sincronizado'}: {roomCode}
                </span>
            </div>
            <div className="flex items-center gap-2">
                <InviteButton roomCode={roomCode} />
                <button type="button" onClick={leaveGroup} className="text-xs bg-red-600 hover:bg-red-700 px-3 py-1 rounded-full transition-colors">
                    Salir
                </button>
            </div>
        </div>
    );
}

export default function Layout() {
    const [sidebarOpen, setSidebarOpen] = useState(false);
    const closeSidebar = useCallback(() => setSidebarOpen(false), []);
    const { customization } = useNovena();

    return (
        <div className="flex min-h-screen text-gray-800">
            <SnowEffect />
            <Sidebar isOpen={sidebarOpen} onClose={closeSidebar} />

            <main className="flex-1 flex flex-col relative w-full min-w-0">
                <Header onMenuClick={() => setSidebarOpen(true)} />
                <GroupStatusIndicator />

                <div className="flex-1 p-4 md:p-8 lg:p-12 max-w-4xl mx-auto w-full">
                    <Outlet />
                </div>

                <footer className="px-4 pb-4 text-center">
                    <p className="text-xs text-gray-500 dark:text-gray-400 font-serif italic">
                        Hecho con amor por la familia {customization?.familyName || FAMILIA_POR_DEFECTO}
                    </p>
                </footer>
            </main>
        </div>
    );
}
