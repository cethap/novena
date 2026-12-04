// Las oraciones fijas de la novena. Cada oración es una lista de bloques:
//   { tipo: 'parrafo', texto }   el texto que se reza
//   { tipo: 'pausa', texto }     un momento de silencio dentro de la oración
//   { tipo: 'rubrica', texto }   lo que se reza al terminar; {padrenuestro}, {avemaria} y {gloria} se muestran como
//                                enlaces que abren el rezo (src/data/rezos.js)
// `imagen` es la clave de la ilustración en la edición activa (src/data/ediciones.js).
const AMEN = { tipo: 'parrafo', texto: 'Amén.' };

export const ORACIONES = {
    todosDias: {
        titulo: 'Oración para Todos los Días',
        imagen: 'intro',
        bloques: [
            { tipo: 'parrafo', texto: 'Benignísimo Dios de infinita caridad, que tanto amasteis a los hombres, que les disteis en vuestro Hijo la mejor prenda de vuestro amor, para que hecho hombre en las entrañas de una Virgen naciese en un pesebre para nuestra salud y remedio; yo, en nombre de todos los mortales, os doy infinitas gracias por tan soberano beneficio.' },
            { tipo: 'parrafo', texto: 'En retorno de él os ofrezco la pobreza, humildad y demás virtudes de vuestro Hijo humanado, suplicándoos por sus divinos méritos, por las incomodidades en que nació y por las tiernas lágrimas que derramó en el pesebre, que dispongáis nuestros corazones con humildad profunda, con amor encendido, con tal desprecio de todo lo terreno, para que Jesús recién nacido tenga en ellos su cuna y more eternamente.' },
            AMEN,
            { tipo: 'rubrica', texto: 'Se reza tres veces el {gloria}' },
        ],
    },
    virgen: {
        titulo: 'Oración a la Santísima Virgen',
        imagen: 'virgen',
        bloques: [
            { tipo: 'parrafo', texto: 'Soberana María, que por vuestras grandes virtudes y especialmente por vuestra humildad, merecisteis que todo un Dios os escogiese por madre suya, os suplico que vos misma preparéis y dispongáis mi alma y la de todos los que en este tiempo hiciesen esta novena, para el nacimiento espiritual de vuestro adorado Hijo.' },
            { tipo: 'parrafo', texto: '¡Oh dulcísima Madre!, comunicadme algo del profundo recogimiento y divina ternura con que lo aguardasteis vos, para que nos hagáis menos indignos de verle, amarle y adorarle por toda la eternidad.' },
            AMEN,
            { tipo: 'rubrica', texto: 'Se reza nueve veces el {avemaria}' },
        ],
    },
    sanJose: {
        titulo: 'Oración a San José',
        imagen: 'sanJose',
        bloques: [
            { tipo: 'parrafo', texto: '¡Oh santísimo José, esposo de María y padre putativo de Jesús! Infinitas gracias doy a Dios porque os escogió para tan altos ministerios y os adornó con todos los dones proporcionados a tan excelente grandeza. Os ruego, por el amor que tuvisteis al Divino Niño, me abraséis en fervorosos deseos de verle y recibirle sacramentalmente, mientras en su divina esencia le veo y le gozo en el cielo.' },
            AMEN,
            { tipo: 'rubrica', texto: 'Se reza el {padrenuestro}, el {avemaria} y el {gloria}' },
        ],
    },
    nino: {
        titulo: 'Oración al Niño Jesús',
        imagen: 'nino',
        bloques: [
            { tipo: 'parrafo', texto: 'Acordaos, ¡oh dulcísimo Niño Jesús!, que dijisteis a la venerable Margarita del Santísimo Sacramento, y en persona suya a todos vuestros devotos, estas palabras tan consoladoras para nuestra pobre humanidad agobiada y doliente: «Todo lo que quieras pedir, pídelo por los méritos de mi infancia y nada te será negado».' },
            { tipo: 'parrafo', texto: 'Llenos de confianza en vos, ¡oh Jesús!, que sois la misma verdad, venimos a exponeros toda nuestra miseria. Ayudadnos a llevar una vida santa, para conseguir una eternidad bienaventurada. Concedednos, por los méritos infinitos de vuestra encarnación y de vuestra infancia, la gracia de la cual necesitamos tanto.' },
            { tipo: 'pausa', texto: 'Se hace una pausa para pedir la gracia que se desea conseguir' },
            { tipo: 'parrafo', texto: 'Nos entregamos a vos, ¡oh Niño omnipotente!, seguros de que no quedará frustrada nuestra esperanza, y de que en virtud de vuestra divina promesa, acogeréis y despacharéis favorablemente nuestra súplica.' },
            AMEN,
        ],
    },
};
