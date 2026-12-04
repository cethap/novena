// The two editions of the novena. "papel" is this year's: cardboard pictures and villancicos sung in the paper
// Bethlehem (public/papel). "dulce" is last year's: the candy pictures and the villancicos on YouTube.
// Pictures are keyed by what they show; `ratio` (width / height) reserves their space before they load.
export const EDICION_POR_DEFECTO = 'papel';

/** The family that signs the novena when the link does not name another one (?familyName=). */
export const FAMILIA_POR_DEFECTO = 'Tapasco Zúñiga';

export const EDICIONES = {
  papel: {
    nombre: 'Papel',
    descripcion: 'Pesebre de cartón',
    villancicos: 'papel',
    imagenes: {
      intro: { src: '/papel/retratos/oracion.jpg', ratio: 0.8, alt: 'Dos niños de cartón rezan la novena junto a una vela' },
      virgen: { src: '/papel/retratos/virgen.jpg', ratio: 0.8, alt: 'La Virgen María de cartón, con manto azul y las manos juntas' },
      sanJose: { src: '/papel/retratos/san-jose.jpg', ratio: 0.8, alt: 'San José de cartón con su vara florecida' },
      nino: { src: '/papel/retratos/nino.jpg', ratio: 1.6, alt: 'El Niño Jesús de cartón dormido en el pesebre' },
      familia: { src: '/papel/retratos/familia.jpg', ratio: 1.6, alt: 'La Sagrada Familia de cartón bajo la estrella de Belén' },
      gozos: { src: '/papel/retratos/gozos.jpg', ratio: 1.78, alt: 'Tres ángeles de cartón cantan sobre nubes' },
      villancicos: { src: '/papel/retratos/villancicos.jpg', ratio: 1.78, alt: 'Tres niños de cartón cantan con tambor, maracas y cuatro' },
    },
  },
  dulce: {
    nombre: 'Dulce',
    descripcion: 'Los dulces del año pasado',
    villancicos: 'youtube',
    imagenes: {
      intro: { src: '/oracion-todos-los-dias.png', ratio: 0.88, alt: 'Figura de dulce rezando con un libro' },
      virgen: { src: '/virgen-maria.png', ratio: 0.86, alt: 'La Virgen María de dulce con el Niño en brazos' },
      sanJose: { src: '/san-jose-bunuelo.png', ratio: 0.89, alt: 'San José hecho de buñuelo con su vara' },
      nino: { src: '/bebe-jesus.png', ratio: 1.7, alt: 'El Niño Jesús de arequipe envuelto en hojaldre' },
      familia: { src: '/holly-family.png', ratio: 1.37, alt: 'La Sagrada Familia hecha de dulces' },
      gozos: { src: '/gozos.png', ratio: 1.88, alt: 'Tres ángeles de merengue cantan con sus libros' },
      villancicos: { src: '/villancicos.png', ratio: 2.22, alt: 'Natilla, buñuelo y empanada cantan villancicos' },
    },
  },
};
