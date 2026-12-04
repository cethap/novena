import { useEdition } from '../../context/EditionContext';

/**
 * One picture of the novena in the active edition: a framed cardboard scene (papel) or a candy figure (dulce).
 * `nombre` is a key of the edition's `imagenes`; `alto` is the tallest it may get, in rem.
 */
export default function Lamina({ nombre, alto = 22, decorativa = false, className = '' }) {
    const { edicion, imagenes } = useEdition();
    const { src, ratio, alt } = imagenes[nombre];
    const style = { aspectRatio: String(ratio), width: `min(100%, ${(alto * ratio).toFixed(1)}rem)` };

    return (
        <div className={`lamina lamina-${edicion} ${className}`} style={style}>
            <img src={src} alt={decorativa ? '' : alt} loading="lazy" decoding="async" />
        </div>
    );
}
