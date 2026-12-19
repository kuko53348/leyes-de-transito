// src/data/cases/casos-c.js
// Caso práctico — Capítulo 3: Normas de circulación (CONASET 2026)

export const casosC = [
  {
    id: 'caso-velocidad',
    chapter: 'cap6',
    image: 'assets/cases/caso-velocidad.webp',
    title: 'La lluvia no perdona la prisa',
    tagline: 'Un atraso al aeropuerto, una avenida mojada y un paso de cebra que no perdonó.',
    story: [
      'Son las 9:45 de un martes de invierno y el vuelo de Rodrigo sale a las 11:00. Salió tarde de la casa, así que entra a la avenida con el pie pesado: el velocímetro marca 75 km/h en una vía urbana donde el máximo es 50. "Voy a recuperar los minutos", piensa, mientras la lluvia fina cubre el pavimento.',
      'Tres cuadras más adelante, una mujer espera en la vereda junto al paso de cebra. Mira a ambos lados y cruza. Rodrigo la ve y pisa el freno, pero el auto no responde como él esperaba: entre el segundo que tarda en reaccionar y la frenada sobre el asfalto mojado, el auto recorre decenas de metros. No alcanza a detenerse.',
      'La mujer golpea el capó y cae. La ambulancia llega en minutos; el vuelo de Rodrigo, ya no importa. Mientras espera a Carabineros, hace el cálculo que debió hacer antes de salir: a 50 km/h habría necesitado unos 25 metros para frenar en pavimento seco; a 75 km/h, con lluvia y con el segundo de reacción, la distancia fue mucho mayor.'
    ],
    decision: '¿Qué debería haber hecho Rodrigo?',
    options: [
      'Respetar el límite de 50 km/h y salir con más anticipación: en lluvia se necesita más distancia para frenar',
      'Adelantar por la derecha al auto lento que tenía delante para no perder tiempo',
      'Tocar la bocina al acercarse a cada cruce para que los peatones se detengan',
      'Circular más pegado al eje de la calzada para ver mejor a los peatones'
    ],
    correct: 0,
    lesson: 'A mayor velocidad, mayor es la distancia de reacción y de frenado, y en lluvia la adherencia baja: el asfalto mojado resbala más que el seco. El límite urbano de 50 km/h existe porque en la ciudad siempre puede aparecer un peatón, un ciclista o un cruce. Ningún atraso vale lo que cuesta un atropello.',
    rule: 'Zona urbana: 50 km/h máximo. A 50 km/h se necesitan unos 25 metros para detenerse con pavimento bueno y seco; a 100 km/h, unos 80 metros. En asfalto mojado la distancia de frenado es significativamente mayor que en seco (Libro para la Conducción en Chile, CONASET 2026).'
  }
];
