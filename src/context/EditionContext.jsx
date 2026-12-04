import { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { EDICIONES, EDICION_POR_DEFECTO } from '../data/ediciones';

const STORAGE_KEY = 'novena_edicion';
const EditionContext = createContext(null);

function readSavedEdition() {
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved && Object.hasOwn(EDICIONES, saved) ? saved : EDICION_POR_DEFECTO;
}

/** Which edition of the novena is shown ("papel" by default, "dulce" on request); the choice is remembered. */
export function EditionProvider({ children }) {
    const [edicion, setEdicion] = useState(readSavedEdition);

    useEffect(() => {
        localStorage.setItem(STORAGE_KEY, edicion);
        document.documentElement.dataset.edicion = edicion;
    }, [edicion]);

    const value = useMemo(() => ({ edicion, setEdicion, ...EDICIONES[edicion] }), [edicion]);

    return <EditionContext.Provider value={value}>{children}</EditionContext.Provider>;
}

export function useEdition() {
    return useContext(EditionContext);
}
