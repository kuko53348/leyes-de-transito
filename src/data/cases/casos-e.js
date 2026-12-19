// src/data/cases/casos-e.js
// Caso práctico — Conducción en circunstancias especiales (CONASET 2026)

export const casosE = [
  {
    id: 'caso-lluvia',
    chapter: 'cap7',
    image: 'assets/cases/caso-lluvia.webp',
    title: 'Las primeras gotas',
    tagline: 'Después de un mes seco, la lluvia convirtió el asfalto en una pista de hielo.',
    story: [
      'La Camila volvía del trabajo por la ruta cuando empezaron a caer las primeras gotas después de casi un mes sin lluvia. Llevaba dos años manejando el mismo camino y lo conocía de memoria, así que mantuvo la misma velocidad de siempre: 95 km/h, justo bajo el límite.',
      'A la salida de una curva, el auto de adelante frenó. La Camila pisó el freno con firmeza, como en cualquier otro día, y sintió que el vehículo seguía de largo. La distancia que siempre le alcanzaba ahora no alcanzaba. Alcanzó a esquivar por la berma, con las ruedas patinando sobre el barro, y se detuvo con el motor en marcha y las manos temblando.',
      'El auto de adelante se había detenido porque un perro cruzaba. No hubo choque, pero la Camila se quedó un buen rato mirando la calzada: la delgada capa de agua con polvo y aceite brillaba justo donde había frenado.'
    ],
    decision: '¿Qué debió hacer la Camila cuando comenzó a llover?',
    options: [
      'Bajar la velocidad y aumentar la distancia, sobre todo por las primeras gotas sobre un pavimento seco',
      'Mantener la velocidad: el límite máximo permite circular a 95 km/h con lluvia',
      'Frenar a fondo en cada curva para comprobar el agarre',
      'Encender las luces altas y seguir igual'
    ],
    correct: 0,
    why: 'En la vida real: las primeras gotas son las más peligrosas, porque el agua se mezcla con el polvo y el aceite del asfalto y forma una película resbaladiza. Con la calzada mojada, la distancia de frenado es al menos el doble: por eso se baja la velocidad y se deja más espacio, no se espera a que el auto avise.',
    lesson: 'Con lluvia, tu distancia de frenado será a lo menos el doble que en condiciones ideales. Las primeras gotas tras un período seco son el momento de mayor riesgo, y un vehículo que patina se corrige soltando el freno, no apretándolo más. La regla es simple: cuando ves agua en la calzada, la velocidad baja antes de que la necesites.',
    rule: 'Conducción en circunstancias especiales: lluvia, aquaplaning y distancia de frenado (CONASET 2026, págs. 117-119).'
  }
];
