import { useMemo } from 'react';
import { useEdition } from '../../context/EditionContext';
import { tornOutlines } from './torn';

/**
 * One picture of the novena in the active edition: a cardboard scene torn out of its sheet by hand (papel) or a
 * candy figure (dulce). `nombre` is a key of the edition's `imagenes`; `alto` is the tallest it may get, in rem.
 */
export default function Lamina({ nombre, alto = 22, decorativa = false, className = '' }) {
    const { edicion, imagenes } = useEdition();
    const { src, ratio, alt } = imagenes[nombre];
    const style = { aspectRatio: String(ratio), width: `min(100%, ${(alto * ratio).toFixed(1)}rem)` };

    // in the paper edition the picture is torn out by hand: an uneven shape with the white of the paper as its rim
    const torn = useMemo(() => (edicion === 'papel' ? tornOutlines(nombre) : {}), [edicion, nombre]);

    return (
        <div className={`lamina lamina-${edicion} ${className}`} style={style}>
            <div className="lamina-hoja" style={{ clipPath: torn.sheet }}>
                <img src={src} alt={decorativa ? '' : alt} loading="lazy" decoding="async" style={{ clipPath: torn.print }} />
            </div>
        </div>
    );
}
