// src/data/quiz/qcap2.js
// Banco de preguntas del Capítulo 2 — Los principios de la conducción (CONASET 2026)
// cap2-q1 a cap2-q8: preguntas del capítulo · cap2-q9 y cap2-q10: situacionales

export const quizCap2 = [
  {
    id: 'cap2-q1',
    chapter: 'cap2',
    difficulty: 1,
    q: 'Mientras conduces se enciende la luz de presión de aceite. ¿Qué debes hacer?',
    options: [
      'Continuar hasta tu destino y revisar después.',
      'Acelerar suavemente para que la bomba de aceite trabaje mejor.',
      'Agregar agua al radiador para compensar.',
      'Detener el motor de inmediato y no ponerlo en marcha hasta repararlo.'
    ],
    correct: 3,
    why: 'En la vida real: esa luz indica que el motor no está siendo lubricado correctamente. Si sigues rodando, las piezas móviles se desgastan por fricción y puedes causar una avería grave y costosa. Detente en un lugar seguro apenas puedas.',
    hint: 'La luz roja indica avería grave: el motor está sin lubricación.'
  },
  {
    id: 'cap2-q2',
    chapter: 'cap2',
    difficulty: 2,
    q: 'Si duplicas tu velocidad, la distancia de frenado:',
    options: [
      'Se duplica.',
      'Aumenta cuatro veces.',
      'Aumenta nueve veces.',
      'Se mantiene, porque los frenos compensan.'
    ],
    correct: 1,
    why: 'En la vida real: la distancia de frenado crece al cuadrado de la velocidad. Si a 40 km/h te detienes justo antes del peatón, a 80 km/h necesitarías cuatro veces esa distancia. El doble de velocidad no es el doble de riesgo: es mucho más.',
    hint: 'La distancia crece al cuadrado de la velocidad.'
  },
  {
    id: 'cap2-q3',
    chapter: 'cap2',
    difficulty: 2,
    q: '¿Qué hace el sistema ABS durante una frenada de emergencia?',
    options: [
      'Reduce siempre la distancia de frenado a la mitad.',
      'Bloquea las ruedas para detener antes el vehículo.',
      'Evita que las ruedas se bloqueen y permite mantener el control de la dirección.',
      'Actúa solo cuando el freno de mano está puesto.'
    ],
    correct: 2,
    why: 'En la vida real: con las ruedas bloqueadas el auto se desliza sobre el pavimento y no responde al volante. El ABS reduce levemente la presión de frenado para que las ruedas sigan girando: mantén el pedal a fondo y esquiva el obstáculo mientras el sistema trabaja.',
    hint: 'Bloqueo de ruedas significa pérdida del control de la dirección.'
  },
  {
    id: 'cap2-q4',
    chapter: 'cap2',
    difficulty: 2,
    q: 'Para que la banda abdominal del cinturón cumpla su función debe ir:',
    options: [
      'Sobre el abdomen, para sujetar bien el torso.',
      'Sobre los huesos de la cadera, por debajo del abdomen.',
      'Suelta, para no incomodar al conducir.',
      'A la altura del ombligo, lo más arriba posible.'
    ],
    correct: 1,
    why: 'En la vida real: si la banda queda sobre el abdomen, en un choque puede provocar lesiones internas graves. Sobre los huesos de la cadera reparte la fuerza en una zona resistente del cuerpo. Esto también aplica a las embarazadas: el cinturón bien puesto no daña al bebé; no usarlo sí.',
    hint: 'La banda va sobre huesos resistentes, no sobre partes blandas.'
  },
  {
    id: 'cap2-q5',
    chapter: 'cap2',
    difficulty: 2,
    q: '¿Cuál de estas afirmaciones sobre el airbag es correcta?',
    options: [
      'Reemplaza al cinturón, así que puedes soltarte el cinturón en viajes cortos.',
      'Solo es eficaz en combinación con el cinturón: juntos reducen un 20% la probabilidad de lesiones mortales.',
      'Se infla lentamente para amortiguar el cuerpo.',
      'Solo protege en choques a más de 100 km/h.'
    ],
    correct: 1,
    why: 'En la vida real: el airbag se infla en milésimas de segundo, a una velocidad de hasta 300 km/h, y está diseñado para trabajar en equipo con el cinturón. Sin cinturón, el cuerpo avanza hacia la bolsa antes de que se extienda y el golpe puede ser gravísimo.',
    hint: 'El airbag trabaja en equipo con el cinturón, no en su reemplazo.'
  },
  {
    id: 'cap2-q6',
    chapter: 'cap2',
    difficulty: 1,
    q: '¿Cómo se regula el apoya cabezas para que cumpla su función?',
    options: [
      'A la altura de los hombros, para no tocar el cuello.',
      'Lo más abajo posible, para apoyar la nuca.',
      'A la altura de las orejas y a menos de 4 cm de la cabeza.',
      'Cualquier posición sirve: es solo una comodidad.'
    ],
    correct: 2,
    why: 'En la vida real: en un choque por alcance, la cabeza sale disparada hacia atrás y un apoya cabezas mal regulado deja el cuello desprotegido: es el efecto latigazo. La altura correcta es la de tus orejas, y la distancia a la cabeza, menos de 4 centímetros.',
    hint: 'Protege el cuello en el choque por alcance: piensa en el efecto latigazo.'
  },
  {
    id: 'cap2-q7',
    chapter: 'cap2',
    difficulty: 1,
    q: 'Un choque a 50 km/h sin cinturón equivale a:',
    options: [
      'Caerse de una silla.',
      'Lanzarse desde un cuarto piso.',
      'Tropezar corriendo en la calle.',
      'Caerse de una bicicleta detenida.'
    ],
    correct: 1,
    why: 'En la vida real: la energía del impacto te lanza contra el tablero como si cayeras de un cuarto piso sin red. A 70 km/h equivale a un séptimo piso, y a 90 km/h, a un piso 11. Ningún cuerpo resiste eso sin sujeción.',
    hint: 'Compara la energía del choque con una caída desde altura.'
  },
  {
    id: 'cap2-q8',
    chapter: 'cap2',
    difficulty: 2,
    q: 'A 72 km/h y con un tiempo de reacción de un segundo, ¿cuántos metros recorres antes de comenzar a frenar?',
    options: [
      'Unos 20 metros.',
      'Unos 5 metros.',
      'Unos 50 metros.',
      'Unos 100 metros.'
    ],
    correct: 0,
    why: 'En la vida real: la distancia de reacción se suma a la de frenado para obtener la distancia de detención. Mientras tu pie viaja al pedal, el auto avanza solo: a 72 km/h son 20 metros de puro reflejo. Para estimarla, multiplica por tres la primera cifra de tu velocidad.',
    hint: 'Multiplica por tres la primera cifra de la velocidad (7 × 3).'
  },
  {
    id: 'cap2-q9',
    chapter: 'cap2',
    difficulty: 3,
    q: 'Vas al almacén "a la vuelta de la esquina" con tu hermano, que va atrás sin cinturón porque "es cerca". ¿Qué haces?',
    options: [
      'Partes igual: a menos de 30 km/h no pasa nada.',
      'No partes hasta que se abroche el cinturón, como harías en un viaje largo.',
      'Le pides que se pase al asiento delantero, que es más seguro.',
      'Conduces por calles con menos tráfico para reducir el riesgo.'
    ],
    correct: 1,
    why: 'En la vida real: la mayoría de los siniestros con víctimas se produce a pocos kilómetros del hogar, y en una frenada brusca a 50 km/h una persona de 70 kg golpea con una fuerza cercana a tres toneladas. Además, quien va suelto atrás sale disparado contra quien va adelante. El cinturón se usa siempre, en todos los asientos.',
    hint: 'La mayoría de los siniestros con víctimas ocurre a pocos kilómetros del hogar.'
  },
  {
    id: 'cap2-q10',
    chapter: 'cap2',
    difficulty: 3,
    q: 'Tu amigo te dice que no necesita cinturón porque su auto tiene airbag y "muchos sistemas de seguridad". ¿Qué le respondes?',
    options: [
      'Que el airbag reemplaza al cinturón y lo protege igual.',
      'Que el airbag solo es eficaz junto al cinturón: sin cinturón, puede causarle graves lesiones.',
      'Que el airbag solo protege en los asientos delanteros, así que atrás no importa.',
      'Que los sistemas de seguridad solo funcionan en carretera, no en ciudad.'
    ],
    correct: 1,
    why: 'En la vida real: el airbag se infla a una velocidad de hasta 300 km/h y está diseñado para trabajar en equipo con el cinturón. Sin cinturón, la persona avanza hacia la bolsa antes de que se extienda por completo y el golpe puede ser gravísimo. Ningún dispositivo sustituye al cinturón: todos lo complementan.',
    hint: 'El airbag está diseñado para complementar al cinturón, no para reemplazarlo.'
  }
];
