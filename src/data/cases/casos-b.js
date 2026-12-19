// src/data/cases/casos-b.js
// Casos prácticos del grupo B (Capítulo 2 — CONASET 2026)

export const casosB = [
  {
    id: 'caso-cena',
    chapter: 'cap4',
    image: 'assets/cases/caso-cena.webp',
    title: 'Dos copas y un pisco sour',
    tagline: 'El anfitrión tomó "solo" un poco, se llevó las llaves y el control policial hizo el resto.',
    story: [
      'El cumpleaños de la Jose fue en casa de su primo Matías. Entre risas y torta, Matías se tomó dos copas de vino y un pisco sour: "nada", según él, porque comió harto y, además, jura que maneja mejor con un poco de ánimo.',
      'A la salida, Matías se ofreció a llevar a todos a sus casas. Nadie quiso quedar de aguafiestas y subieron. En el camino aceleraba más de la cuenta y se pasó un disco en amarillo, para demostrar lo bien que controlaba el auto.',
      'Dos cuadras más allá, un control policial. Matías intentó cambiarse de pista a última hora, pero ya lo habían visto. La prueba respiratoria marcó 0,9 gramos por mil: estado de ebriedad.'
    ],
    decision: '¿Qué debería haber hecho el grupo antes de subir al auto?',
    options: [
      'Negarse a subir y elegir otra forma de volver: conductor designado, taxi o quedarse a dormir',
      'Subir, pero pedirle a Matías que manejara lento y por calles interiores',
      'Tomarse un café con Matías y esperar media hora a que se le pasara',
      'Dejar que Matías manejara, porque solo eran dos copas y un pisco sour'
    ],
    correct: 0,
    lesson: 'El alcohol empieza a afectar desde la primera copa: baja la atención, crece la sobreconfianza y se sobreestima la propia capacidad. La única tasa segura para conducir es 0, y ninguna comida, café o espera corta cambia eso: el cuerpo elimina el alcohol a un ritmo fijo de 0,10 a 0,15 gramos por litro por hora. La alternativa es el conductor designado, el taxi o pasar la noche.',
    rule: 'Capítulo 2, "La persona en el tránsito": alcohol en la conducción, límites legales y Ley Emilia (CONASET 2026, págs. 50-53).'
  },
  {
    id: 'caso-fatiga',
    chapter: 'cap4',
    image: 'assets/cases/caso-fatiga.webp',
    title: 'Un segundo con los ojos cerrados',
    tagline: 'Salió del turno de noche directo a la carretera. La ruta recta no perdonó.',
    story: [
      'Benjamín terminó su turno nocturno a las 6 de la mañana y, en vez de dormir, partió de inmediato a la playa para aprovechar el fin de semana largo. "Duermo cuando llegue", pensó.',
      'La carretera era recta, con poco tráfico y el sol recién saliendo. A la altura del kilómetro 80 sintió los párpados pesados, bostezos profundos y un frío extraño, así que subió la calefacción y siguió.',
      'Cerró los ojos "un segundo". Cuando los abrió, el auto iba sobre la berma y el ruido de las piedras lo despertó por completo. No recordaba haberse dormido: acababa de vivir un microsueño.'
    ],
    decision: '¿Qué debió hacer Benjamín apenas aparecieron los primeros síntomas de sueño?',
    options: [
      'Detenerse en un lugar seguro y dormir 20 a 30 minutos antes de seguir',
      'Subir la calefacción y poner la música fuerte para despabilarse',
      'Tomar una bebida energética y acelerar para llegar pronto',
      'Seguir conduciendo, porque los microsueños son normales en la madrugada'
    ],
    correct: 0,
    lesson: 'La fatiga deteriora la conducción tanto como el alcohol: aumenta el tiempo de reacción, crecen las distracciones y aparecen microsueños de algunos segundos de los que no tienes conciencia ni al despertar. Como referencia del libro: un estornudo de un segundo a 90 km/h ya son 25 metros sin atención a la vía; imagina lo que recorre un microsueño a velocidad de carretera. Dormir antes de viajar es parte del viaje.',
    rule: 'Capítulo 2, "La persona en el tránsito": cansancio, sueño, microsueños y fatiga al volante (CONASET 2026, págs. 62-66).'
  }
];
