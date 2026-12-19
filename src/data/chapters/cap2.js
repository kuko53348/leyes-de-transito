// src/data/chapters/cap2.js
// Capítulo 2 — Los principios de la conducción (CONASET 2026, págs. 11-32)

export const cap2 = {
  id: 'cap2',
  number: 2,
  title: 'Los principios de la conducción',
  tagline: 'Cómo funciona tu vehículo, qué leyes físicas lo gobiernan y por qué el cinturón y el airbag salvan vidas.',
  icon: 'build',
  image: 'assets/chapters/cap2.webp',
  minutes: 6,
  sections: [
    {
      title: 'Tu vehículo por dentro',
      blocks: [
        {
          t: 'p',
          x: 'Para conducir con seguridad debes mantener el automóvil en buenas condiciones, y para eso hay que conocer sus sistemas principales. El panel de instrumentos es el medio de comunicación del vehículo contigo: te alerta sobre el estado de cada sistema.'
        },
        {
          t: 'list',
          x: [
            'Verde: indican la puesta en funcionamiento.',
            'Rojo: atención inmediata, avería grave.',
            'Amarillo o ámbar: advierten de un posible problema a revisar.',
            'El tacómetro muestra las revoluciones del motor; el velocímetro, tu rapidez instantánea; el odómetro, la distancia recorrida.'
          ]
        },
        {
          t: 'p',
          x: 'El sistema de lubricación reparte aceite a las piezas móviles del motor. Si se enciende la luz de presión de aceite, detén el motor de inmediato y no lo pongas en marcha hasta repararlo. El sistema eléctrico genera energía con el alternador y la guarda en la batería; los fusibles protegen los accesorios de incendios y daños.'
        },
        {
          t: 'p',
          x: 'El sistema de refrigeración enfría el motor con líquido refrigerante: si la temperatura sube, detente y repara la avería. El sistema de escape expulsa los gases de la combustión, que contienen monóxido de carbono: un gas venenoso, incoloro e inodoro. Sus primeros síntomas son dolor de cabeza y vómitos; sal del vehículo y respira aire fresco.'
        },
        {
          t: 'fact',
          x: 'es la profundidad mínima aconsejable de los surcos de los neumáticos, el único punto de apoyo del vehículo con la calzada.',
          stat: '3 mm',
          note: 'Bajo 1,6 mm pierden agarre en pavimento mojado. Cámbialos al menos cada 5 años, aunque se vean bien.'
        },
        {
          t: 'tip',
          x: 'Si sientes olor a gasolina mientras conduces, detente a investigar: es riesgo de incendio. Al cargar combustible, apaga el motor, no fumes y evita respirar los vapores: son inflamables y cancerígenos.'
        }
      ]
    },
    {
      title: 'La energía y las leyes físicas',
      blocks: [
        {
          t: 'p',
          x: 'Tu cuerpo y tu vehículo están sujetos a las leyes físicas del movimiento. Por inercia, un vehículo que se acerca a una curva tiende a seguir en línea recta; a velocidad demasiado alta, la fricción puede no bastar para mantenerlo en la carretera. La fuerza centrífuga depende de la velocidad y de lo cerrada de la curva.'
        },
        {
          t: 'fact',
          x: 'aumenta la energía del movimiento cuando duplicas la velocidad.',
          stat: '×4',
          note: 'La distancia de frenado también crece al cuadrado: si triplicas la velocidad, aumenta 9 veces.'
        },
        {
          t: 'p',
          x: 'La distancia de detención es la suma de la distancia de reacción y la de frenado. Con un tiempo de reacción normal de un segundo, a 36 km/h recorres 10 metros antes de frenar y 20 metros a 72 km/h. Para estimarla, multiplica por tres la primera cifra de tu velocidad (hasta 99 km/h).'
        },
        {
          t: 'list',
          x: [
            'Presiona el pedal de freno con la mayor fuerza posible desde el primer instante.',
            'Con ABS: mantén el pedal a fondo; el sistema evita el bloqueo de las ruedas y te permite dirigir el vehículo.',
            'Sin ABS: si las ruedas se bloquean, suelta el pedal de inmediato para que vuelvan a girar y recuperar el control.',
            'Si el ABS fallara, los frenos siguen funcionando de forma convencional.'
          ]
        },
        {
          t: 'tip',
          x: 'En pendientes pronunciadas usa una marcha baja para que el motor frene y los frenos no se recalienten. Nunca desenganches el motor en bajada: perderías el control del vehículo.'
        }
      ]
    },
    {
      title: 'Elementos de seguridad: el cinturón',
      blocks: [
        {
          t: 'p',
          x: 'La seguridad activa previene el siniestro (neumáticos, frenos, luces); la pasiva reduce sus consecuencias (cinturón, airbag). Todas las personas deben viajar bien sujetas, también en los asientos traseros. Nunca permitas que dos personas compartan un mismo cinturón.'
        },
        {
          t: 'fact',
          x: 'equivale a un choque a 50 km/h sin cinturón: es como lanzarse a la calle desde un cuarto piso sin red de seguridad.',
          stat: '4º piso',
          note: 'A 70 km/h equivale a caer de un séptimo piso, y a 90 km/h, desde un piso 11.'
        },
        {
          t: 'list',
          x: [
            'Banda torácica: sobre la clavícula, a medio camino entre el hombro y el cuello, descendiendo por el centro del pecho.',
            'Banda abdominal: sobre los huesos de la cadera, siempre por debajo del abdomen, también en el embarazo.',
            'Una vez abrochado, estíralo hacia arriba: debe quedar ceñido al cuerpo, sin holguras ni torceduras.',
            'Sin toallas ni almohadones en el asiento: favorecen el deslizamiento y el efecto submarino.'
          ]
        },
        {
          t: 'p',
          x: 'El airbag se infla en milésimas de segundo, a una velocidad de hasta 300 km/h, y solo es eficaz en combinación con el cinturón: juntos pueden reducir un 20% la probabilidad de lesiones mortales. El apoya cabezas, a la altura de tus orejas y a menos de 4 cm de tu cabeza, previene el efecto latigazo.'
        },
        {
          t: 'fact',
          x: 'año de fabricación desde el cual el cinturón trasero es obligatorio.',
          stat: '2002',
          note: 'Pero úsalo igual en cualquier auto: quien va suelto atrás sale disparado hacia adelante y puede golpear mortalmente a quien va delante.'
        },
        {
          t: 'tip',
          x: 'Después de un siniestro, revisa el cinturón: puede haber quedado dañado y ya no proteger. En ese caso, reemplázalo por uno nuevo.'
        }
      ]
    }
  ],
  questions: [
    {
      q: 'Mientras conduces se enciende la luz de presión de aceite. ¿Qué debes hacer?',
      options: [
        'Continuar hasta tu destino y revisar después.',
        'Acelerar suavemente para que la bomba de aceite trabaje mejor.',
        'Agregar agua al radiador para compensar.',
        'Detener el motor de inmediato y no ponerlo en marcha hasta repararlo.'
      ],
      correct: 3,
      why: 'En la vida real: esa luz indica que el motor no está siendo lubricado correctamente. Si sigues rodando, las piezas móviles se desgastan por fricción y puedes causar una avería grave y costosa. Detente en un lugar seguro apenas puedas.'
    },
    {
      q: 'Si duplicas tu velocidad, la distancia de frenado:',
      options: [
        'Se duplica.',
        'Aumenta cuatro veces.',
        'Aumenta nueve veces.',
        'Se mantiene, porque los frenos compensan.'
      ],
      correct: 1,
      why: 'En la vida real: la distancia de frenado crece al cuadrado de la velocidad. Si a 40 km/h te detienes justo antes del peatón, a 80 km/h necesitarías cuatro veces esa distancia. El doble de velocidad no es el doble de riesgo: es mucho más.'
    },
    {
      q: '¿Qué hace el sistema ABS durante una frenada de emergencia?',
      options: [
        'Reduce siempre la distancia de frenado a la mitad.',
        'Bloquea las ruedas para detener antes el vehículo.',
        'Evita que las ruedas se bloqueen y permite mantener el control de la dirección.',
        'Actúa solo cuando el freno de mano está puesto.'
      ],
      correct: 2,
      why: 'En la vida real: con las ruedas bloqueadas el auto se desliza sobre el pavimento y no responde al volante. El ABS reduce levemente la presión de frenado para que las ruedas sigan girando: mantén el pedal a fondo y esquiva el obstáculo mientras el sistema trabaja.'
    },
    {
      q: 'Para que la banda abdominal del cinturón cumpla su función debe ir:',
      options: [
        'Sobre el abdomen, para sujetar bien el torso.',
        'Sobre los huesos de la cadera, por debajo del abdomen.',
        'Suelta, para no incomodar al conducir.',
        'A la altura del ombligo, lo más arriba posible.'
      ],
      correct: 1,
      why: 'En la vida real: si la banda queda sobre el abdomen, en un choque puede provocar lesiones internas graves. Sobre los huesos de la cadera reparte la fuerza en una zona resistente del cuerpo. Esto también aplica a las embarazadas: el cinturón bien puesto no daña al bebé; no usarlo sí.'
    },
    {
      q: '¿Cuál de estas afirmaciones sobre el airbag es correcta?',
      options: [
        'Reemplaza al cinturón, así que puedes soltarte el cinturón en viajes cortos.',
        'Solo es eficaz en combinación con el cinturón: juntos reducen un 20% la probabilidad de lesiones mortales.',
        'Se infla lentamente para amortiguar el cuerpo.',
        'Solo protege en choques a más de 100 km/h.'
      ],
      correct: 1,
      why: 'En la vida real: el airbag se infla en milésimas de segundo, a una velocidad de hasta 300 km/h, y está diseñado para trabajar en equipo con el cinturón. Sin cinturón, el cuerpo avanza hacia la bolsa antes de que se extienda y el golpe puede ser gravísimo.'
    },
    {
      q: '¿Cómo se regula el apoya cabezas para que cumpla su función?',
      options: [
        'A la altura de los hombros, para no tocar el cuello.',
        'Lo más abajo posible, para apoyar la nuca.',
        'A la altura de las orejas y a menos de 4 cm de la cabeza.',
        'Cualquier posición sirve: es solo una comodidad.'
      ],
      correct: 2,
      why: 'En la vida real: en un choque por alcance, la cabeza sale disparada hacia atrás y un apoya cabezas mal regulado deja el cuello desprotegido: es el efecto latigazo. La altura correcta es la de tus orejas, y la distancia a la cabeza, menos de 4 centímetros.'
    },
    {
      q: 'Un choque a 50 km/h sin cinturón equivale a:',
      options: [
        'Caerse de una silla.',
        'Lanzarse desde un cuarto piso.',
        'Tropezar corriendo en la calle.',
        'Caerse de una bicicleta detenida.'
      ],
      correct: 1,
      why: 'En la vida real: la energía del impacto te lanza contra el tablero como si cayeras de un cuarto piso sin red. A 70 km/h equivale a un séptimo piso, y a 90 km/h, a un piso 11. Ningún cuerpo resiste eso sin sujeción.'
    },
    {
      q: 'A 72 km/h y con un tiempo de reacción de un segundo, ¿cuántos metros recorres antes de comenzar a frenar?',
      options: [
        'Unos 20 metros.',
        'Unos 5 metros.',
        'Unos 50 metros.',
        'Unos 100 metros.'
      ],
      correct: 0,
      why: 'En la vida real: la distancia de reacción se suma a la de frenado para obtener la distancia de detención. Mientras tu pie viaja al pedal, el auto avanza solo: a 72 km/h son 20 metros de puro reflejo. Para estimarla, multiplica por tres la primera cifra de tu velocidad.'
    }
  ]
};
