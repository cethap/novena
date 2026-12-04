// The eight villancicos of the novena. `id` names the paper scene (public/papel/songs/<id>.json) and its recording;
// `videoId` is the YouTube video of the candy edition. `letra` is the lyric sheet as sung in the recordings:
// one array per stanza, `coro: true` marks the refrain.
export const VILLANCICOS = [
  {
    id: 'nochepaz',
    titulo: 'Noche de Paz',
    videoId: 'AOBOXc-IhqQ',
    letra: [
      { versos: ['Noche de paz, noche de amor,', 'todo duerme en derredor.', 'Entre los astros que esparcen su luz,', 'bella anunciando al niñito Jesús,', 'brilla la estrella de paz,', 'brilla la estrella de paz.'] },
      { versos: ['Noche de paz, noche de amor,', 'oye humilde el fiel pastor', 'coros celestes que anuncian salud,', 'gracias y glorias en gran plenitud,', 'por nuestro buen Redentor,', 'por nuestro buen Redentor.'] },
      { versos: ['Noche de paz, noche de amor,', 'ved qué bello resplandor', 'luce en el rostro del niño Jesús,', 'en el pesebre, del mundo la luz,', 'astro de eterno fulgor,', 'astro de eterno fulgor.'] },
    ],
  },
  {
    id: 'tamborilero',
    titulo: 'El Tamborilero',
    videoId: 'w21fsV4OWOM',
    letra: [
      { versos: ['El camino que lleva a Belén', 'baja hasta el valle que la nieve cubrió.', 'Los pastorcillos quieren ver a su Rey,', 'le traen regalos en su humilde zurrón,', 'ropopompom, ropopompom.', 'Ha nacido en un portal de Belén', 'el Niño Dios.'] },
      { versos: ['Yo quisiera poner a tus pies', 'algún presente que te agrade, Señor;', 'mas tú ya sabes que soy pobre también', 'y no poseo más que un viejo tambor,', 'ropopompom, ropopompom.', 'En tu honor, frente al portal, tocaré', 'con mi tambor.'] },
      { versos: ['El camino que lleva a Belén', 'yo voy marcando con mi viejo tambor;', 'nada mejor hay que te pueda ofrecer,', 'su ronco acento es un canto de amor,', 'ropopompom, ropopompom.', 'Cuando Dios me vio tocando ante Él,', 'me sonrió.'] },
    ],
  },
  {
    id: 'nanita',
    titulo: 'A la Nanita Nana',
    videoId: 'gzrYhiI9S38',
    letra: [
      { coro: true, versos: ['A la nanita nana, nanita nana, nanita ea,', 'mi Jesús tiene sueño, bendito sea, bendito sea.'] },
      { versos: ['Pimpollo de canela, lirio en capullo,', 'duérmete, vida mía, mientras te arrullo;', 'duérmete, que del alma mi canto brota,', 'y un delirio de amores es cada nota.'] },
      { versos: ['No, Niño, en cuyos ojos el sol fulgura;', 'cerrados, me cercaran de noche oscura;', 'pero cierra, bien mío, tus ojos bellos,', 'aunque tu madre muera sin verse en ellos.'] },
      { versos: ['Fuentecilla que corres clara y sonora,', 'ruiseñor que en la selva cantando lloras,', 'callad mientras la cuna se balancea.', 'A la nanita nana, nanita ea.'] },
    ],
  },
  {
    id: 'anton',
    titulo: 'Antón Tiruliruliru',
    videoId: 'hvFgLesxdTg',
    letra: [
      { coro: true, versos: ['Antón tiruliruliru, Antón tirulirulá,', 'Antón tiruliruliru, Antón tirulirulá.', 'Jesús al pesebre vamos a adorar,', 'Jesús al pesebre vamos a adorar.'] },
      { versos: ['Duérmete, niño chiquito,', 'que la noche viene ya;', 'cierra pronto tus ojitos,', 'que el viento te arrullará.'] },
      { versos: ['Duérmete, niño chiquito,', 'que tu madre velará;', 'cierra pronto tus ojitos,', 'porque la entristecerás.'] },
      { versos: ['Ya dormido en el regazo', 'de María, el Salvador', 'va soñando dulcemente', 'música y cantos de amor.'] },
    ],
  },
  {
    id: 'tutaina',
    titulo: 'Tutaina',
    videoId: 'U7tqTHJRM7A',
    letra: [
      { versos: ['Los pastores de Belén', 'vienen a adorar al Niño;', 'la Virgen y San José', 'lo reciben con cariño.'] },
      { coro: true, versos: ['Tutaina tuturumá,', 'tutaina tuturumaina,', 'tutaina tuturumá, turumá,', 'tutaina tuturumaina.'] },
      { versos: ['Tres reyes vienen también', 'con incienso, mirra y oro,', 'a ofrendar a Dios su bien', 'como el más grande tesoro.'] },
      { versos: ['Vamos todos a cantar', 'con amor y alegría,', 'porque acaba de llegar', 'de los cielos el Mesías.'] },
    ],
  },
  {
    id: 'pastores',
    titulo: 'Vamos, Pastores, Vamos',
    videoId: 'g3wPefy-XjU',
    letra: [
      { coro: true, versos: ['Vamos, pastores, vamos,', 'vamos a Belén,', 'a ver en ese niño', 'la gloria del Edén.'] },
      { versos: ['Ese precioso niño,', 'yo me muero por él;', 'sus ojitos me encantan,', 'su boquita también.', 'El padre le acaricia,', 'la madre mira en él,', 'y los dos, extasiados,', 'contemplan aquel ser.'] },
      { versos: ['Es tan lindo el chiquito', 'que nunca podrá ser', 'que su belleza copien', 'el lápiz ni el pincel;', 'pues el eterno Padre,', 'con inmenso poder,', 'hizo que el Hijo fuera', 'inmenso como Él.'] },
    ],
  },
  {
    id: 'peces',
    titulo: 'Los Peces en el Río',
    videoId: 'YEDg0yB_WP0',
    letra: [
      { versos: ['La Virgen se está peinando', 'entre cortina y cortina;', 'sus cabellos son de oro', 'y el peine de plata fina.'] },
      { coro: true, versos: ['Pero mira cómo beben los peces en el río,', 'pero mira cómo beben por ver a Dios nacido.', 'Beben y beben y vuelven a beber', 'los peces en el río por ver a Dios nacer.'] },
      { versos: ['La Virgen está lavando', 'y tendiendo en el romero,', 'los angelitos cantando', 'y el romero floreciendo.'] },
      { versos: ['La Virgen está lavando', 'con un poquito de jabón;', 'se le picaron las manos,', 'manos de mi corazón.'] },
    ],
  },
  {
    id: 'burrito',
    titulo: 'Mi Burrito Sabanero',
    videoId: 'zqyJ0mSSsR8',
    letra: [
      { versos: ['Con mi burrito sabanero', 'voy camino de Belén.', 'Si me ven, si me ven,', 'voy camino de Belén.'] },
      { versos: ['El lucerito mañanero', 'ilumina mi sendero.', 'Si me ven, si me ven,', 'voy camino de Belén.'] },
      { versos: ['Con mi cuatrico voy cantando,', 'mi burrito va trotando.', 'Si me ven, si me ven,', 'voy camino de Belén.'] },
      { coro: true, versos: ['Tuqui tuqui tuqui tuqui,', 'tuqui tuqui tuqui ta,', 'apúrate, mi burrito,', 'que ya vamos a llegar.', 'Tuqui tuqui tuqui tuqui,', 'tuqui tuqui tuqui tu,', 'apúrate, mi burrito,', 'vamos a ver a Jesús.'] },
    ],
  },
];
