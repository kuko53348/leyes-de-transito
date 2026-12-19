// src/data/chapters/cap6.js
// Capítulo 6 — Normas de circulación (CONASET 2026, págs. 77-108)

export const cap6 = {
  id: 'cap6',
  number: 6,
  title: 'Normas de circulación',
  tagline: 'Señales, semáforos, velocidad y prioridades: el vocabulario que te mantiene seguro en la vía.',
  icon: 'directions_car',
  image: 'assets/chapters/cap6.webp',
  minutes: 14,
  sections: [
    {
      title: 'El lenguaje del tránsito',
      blocks: [
        { t: 'p', x: 'Las normas de circulación se expresan de cuatro maneras: las señales de Carabineros de Chile, los semáforos, la señalización (vertical y demarcaciones) y las reglas del tránsito. Puede que enfrentes más de una instrucción a la vez; por ejemplo, un carabinero regulando un cruce cuyo semáforo funciona. En ese caso, las indicaciones de Carabineros prevalecen sobre todas las demás.' },
        { t: 'lead', x: 'Cuando hay congestión, un siniestro o un semáforo apagado, la palabra del carabinero manda por sobre cualquier otra señal.' },
        { t: 'list', x: [
          'Carabinero visto de frente o de espalda: indica detención.',
          'Carabinero visto de costado: autoriza a avanzar.',
          'Brazo en alto: advertencia; los detenidos deben prepararse para avanzar cuando se ponga de costado.'
        ] }
      ]
    },
    {
      title: 'Los semáforos',
      blocks: [
        { t: 'p', x: 'Los semáforos regulan los cruces de alto flujo para aumentar la seguridad de todos. Mal conocidos o ignorados, convierten la intersección en una zona de riesgo. No respetar la luz roja es una infracción gravísima a la Ley de Tránsito.' },
        { t: 'list', x: [
          'Luz verde: paso. Puedes continuar o virar, salvo que una señal lo prohíba; al virar, cede el paso a peatones y ciclistas que cruzan.',
          'Luz roja: detención antes de la línea de detención, hasta que se encienda la verde.',
          'Luz amarilla: prevención. Detente antes del cruce; si te sorprende tan cerca que frenar es inseguro, continúa con precaución.',
          'Luz roja intermitente: ceda el paso. Avanza solo si no se aproximan vehículos que hagan riesgoso el cruce.',
          'Luz amarilla intermitente: advierte peligro; cruza a velocidad reducida y con precaución.',
          'En vías con pista exclusiva, los semáforos de transporte público afectan solo a esa pista; su luz verde puede ser blanca.'
        ] },
        { t: 'fact', x: 'Con luz verde solo avanza si pasado el cruce tienes al menos 10 metros expeditos en tu pista de circulación.', stat: '10 m', note: 'espacio libre mínimo que debes verificar antes de entrar a un cruce con luz verde' },
        { t: 'tip', x: 'En cruces ferroviarios, la luz blanca indica que no se acerca un tren, pero no que puedas pasar sin peligro: el sistema puede fallar. Verifica siempre que el cruce esté despejado.' }
      ]
    },
    {
      title: 'Las familias de señales verticales',
      blocks: [
        { t: 'p', x: 'Las señales verticales indican a conductores y peatones la forma correcta y segura de usar las vías. Se agrupan en cuatro familias según lo que informan; el detalle de cada señal vive en la sección de señales de la app. Esto es lo esencial para reconocerlas al instante.' },
        { t: 'list', x: [
          'Reglamentarias: prioridades, prohibiciones, restricciones, obligaciones y autorizaciones. Generalmente circulares o rectangulares con orla roja.',
          'Advertencia de peligro: rombo amarillo con símbolo negro. Anuncian peligros o riesgos permanentes.',
          'Informativas: orientan y guían hacia tu destino. Cuadradas o rectangulares; azules en autopistas y autovías, verdes en otras vías y café en atractivos turísticos.',
          'Transitorias: riesgos no permanentes por trabajos en la vía. Son naranjas, salvo la primera señal que anuncia los trabajos, que es amarilla.'
        ] },
        { t: 'tip', x: 'Después de una señal de advertencia de peligro evita adelantar, reduce la velocidad y toma las precauciones del caso: algo riesgoso viene más adelante.' }
      ]
    },
    {
      title: 'Las demarcaciones',
      blocks: [
        { t: 'p', x: 'Las marcas viales aclaran y fortalecen las normas: advierten, dividen la calzada e indican prohibiciones. Leerlas bien te dice cuándo puedes cambiar de pista y cuándo no.' },
        { t: 'list', x: [
          'Línea discontinua blanca: puedes traspasarla para cambiar de pista, avisando tu intención y sin imponer riesgos a los demás.',
          'Línea continua: no la traspases; indica que no hay condiciones de seguridad, como poca visibilidad ante una curva o un cambio de rasante.',
          'Línea mixta: solo puede traspasarla quien circula por el lado en que es segmentada.',
          'Línea de borde de calzada (berma): no circules por la berma; solo en áreas rurales y en emergencia podrás traspasarla para permanecer en ella.',
          'Franja amarilla continua junto a la solera: prohibición de estacionar a lo largo de ella.'
        ] },
        { t: 'fact', x: 'Aunque la línea de detención no esté pintada antes de un paso de cebra, igual existe: se ubica imaginariamente a no menos de un metro antes del paso.', stat: '1 m', note: 'distancia mínima de la línea de detención imaginaria antes de un paso peatonal sin demarcar' },
        { t: 'tip', x: 'Si la intersección está marcada con cuadros amarillos diagonales (demarcación de no bloquear cruce), cruza solo si al otro lado hay espacio suficiente para no quedar detenido en medio.' }
      ]
    },
    {
      title: 'Las reglas del tránsito',
      blocks: [
        { t: 'lead', x: 'En un cruce sin semáforo, sin carabinero y sin señales PARE o Ceda el Paso, la preferencia la tiene siempre el vehículo que se aproxima por tu derecha.' },
        { t: 'list', x: [
          'Al virar no tienes preferencia: respeta el derecho preferente de paso de los demás vehículos y peatones en los cruces.',
          'Al entrar a una rotonda, cede el paso a los vehículos que circulan por ella.',
          'En áreas rurales, si te aproximas a una vía principal por una secundaria, cede el paso a la vía principal.',
          'PARE significa detención total; Ceda el Paso, reducir la velocidad hasta detenerte si es necesario.',
          'Ceder el paso implica que quien tiene la preferencia no modifique su trayectoria ni su velocidad por tu culpa.'
        ] },
        { t: 'p', x: 'Comunica siempre tus maniobras: señaliza con al menos 30 metros de anticipación antes de virar y usa la secuencia espejo, señalización, maniobra antes de cambiar de pista. Si fallan los intermitentes, el brazo extendido horizontal indica viraje a la izquierda y el brazo en ángulo recto hacia arriba, viraje a la derecha.' },
        { t: 'fact', x: 'Cuando el vehículo de adelante frena, tardas cerca de un segundo en reaccionar: a 50 km/h recorres unos 15 metros antes de empezar a frenar.', stat: '15 m', note: 'a 50 km/h; a 70 km/h son 20 m y a 90 km/h, 25 m' },
        { t: 'tip', x: 'En carretera, mantén una distancia en metros parecida a tu velocidad en km/h (a 80 km/h, unos 80 metros) y verifícala con la regla de los tres segundos.' }
      ]
    },
    {
      title: 'La velocidad',
      blocks: [
        { t: 'lead', x: 'En zonas urbanas la velocidad máxima permitida es 50 km/h. No es una sugerencia: es el límite legal, y existe porque la ciudad es impredecible.' },
        { t: 'p', x: 'En zonas no urbanas, con una pista por sentido, los vehículos livianos pueden circular hasta 100 km/h; con dos o más pistas por sentido, hasta 120 km/h. Los buses, camiones y transporte escolar no deben superar 90 km/h, ni los buses interurbanos los 100 km/h. La autoridad puede modificar estos límites instalando las señales correspondientes.' },
        { t: 'fact', x: 'Para detenerte a 50 km/h necesitas unos 25 metros con pavimento bueno y seco; a 100 km/h, unos 80 metros. La distancia no crece al doble: crece mucho más.', stat: '25 m', note: 'distancia de detención a 50 km/h con pavimento seco; a 100 km/h son unos 80 m' },
        { t: 'list', x: [
          'Reduce la velocidad cuando la visibilidad esté reducida por mal tiempo o escasa iluminación.',
          'Baja la velocidad al aproximarte a una curva o a la cima de una cuesta.',
          'Circula más lento con pavimento resbaladizo o en caminos angostos y sinuosos.',
          'Frena cerca de buses o transporte escolar detenidos, niños en la calzada, animales, trabajos o siniestros en la vía.',
          'Afuera de un colegio, en horarios de entrada y salida de clases: máximo 30 km/h.'
        ] },
        { t: 'tip', x: 'A mayor velocidad, menor es tu campo visual. Y recuerda: en ripio la frenada es mucho más larga que en asfalto, y el asfalto mojado resbala más que el seco.' }
      ]
    },
    {
      title: 'Encuentros y adelantamientos',
      blocks: [
        { t: 'p', x: 'Dos vehículos que vienen de frente se aproximan a una velocidad igual a la suma de ambas, y tendemos a calcular mal el punto de cruce. Mantente cerca del borde derecho de la calzada y desconfía del vehículo que viene en contra: puede invadir tu pista.' },
        { t: 'p', x: 'Los adelantamientos se hacen siempre por la izquierda. Antes de adelantar pregúntate qué ganas: pasar de 60 a 80 km/h solo te ahorra 2 minutos y 30 segundos cada 10 kilómetros.' },
        { t: 'fact', x: 'A 90 km/h, un adelantamiento tarda unos 8 segundos. Si aparece un vehículo en contra a 350 metros, también a 90 km/h, cada uno recorre 200 metros en ese lapso: el siniestro es un hecho.', stat: '200 m', note: 'lo que avanza cada vehículo durante un adelantamiento de 8 segundos a 90 km/h' },
        { t: 'list', x: [
          'No adelantes traspasando el eje en puentes, viaductos, túneles o cruces ferroviarios, ni a menos de 200 metros de ellos.',
          'Tampoco en curvas, cimas de cuesta, cruces o pasos peatonales sin semáforo, aunque no necesites traspasar el eje.',
          'Solo puedes adelantar por la derecha si el vehículo alcanzado va a virar a la izquierda, o en vías urbanas con tres o más pistas por sentido (sobrepaso).',
          'Si aparece un vehículo en sentido contrario, interrumpe el adelantamiento en lugar de completarlo sin certeza.'
        ] },
        { t: 'tip', x: 'Cuando te adelanten, no aumentes tu velocidad y córrete lo más posible a la derecha; en caso de peligro, ayuda a quien te adelanta disminuyendo la velocidad.' }
      ]
    },
    {
      title: 'Estacionamiento y detención',
      blocks: [
        { t: 'p', x: 'Estaciona siempre al lado derecho de la calzada, en el sentido del tránsito. Solo excepcionalmente, y cuando la señalización lo permita, podrás estacionar al lado izquierdo.' },
        { t: 'fact', x: 'En paralelo a la cuneta, deja el vehículo a no más de 30 centímetros de ella y con al menos 60 centímetros de distancia respecto de otros vehículos estacionados.', stat: '30 cm', note: 'máximo permitido hasta la cuneta; 60 cm es el mínimo entre vehículos' },
        { t: 'list', x: [
          'Prohibido estacionar y detenerse: aceras y pasos de peatones, doble fila, dentro de un cruce, ciclovías, puentes, túneles y calzadas o bermas de caminos de dos o más pistas por sentido.',
          'No estaciones a menos de 5 metros de un grifo ni a menos de 10 metros de una esquina, de una señal PARE o Ceda el Paso, de cuarteles de bomberos, postas u hospitales.',
          'Tampoco a menos de 15 metros de la entrada de recintos militares o policiales, ni a menos de 20 metros de una parada de locomoción colectiva o de un cruce ferroviario.',
          'Puedes detenerte en un lugar reservado solo si permaneces en tu vehículo para retirarlo cuando llegue quien tiene la reserva.'
        ] },
        { t: 'p', x: 'No circules en retroceso salvo para mantener la libre circulación, incorporarte o estacionar, y nunca retrocedas en un cruce salvo indicación expresa de Carabineros. En cruces ferroviarios, un tren a 100 km/h necesita entre 800 y 1.000 metros para detenerse: la responsabilidad de no cruzarlo en su camino es siempre tuya.' },
        { t: 'tip', x: 'En pendiente, deja las ruedas hacia el interior de la calzada si estacionas en subida y hacia la cuneta si estacionas en bajada. En una emergencia en la vía, usa chaleco de alta visibilidad con bandas reflectantes de al menos 50 milímetros de ancho.' }
      ]
    },
    {
      title: 'Cruces ferroviarios',
      blocks: [
        { t: 'p', x: 'Respeta la señalización de los cruces ferroviarios y crúzalos solo con total certeza de que no viene un tren. Aunque el cruce tenga barreras automáticas o señales luminosas y acústicas, no te confíes: detente siempre, mira en ambas direcciones y escucha, apagando la radio si la llevas encendida.' },
        { t: 'lead', x: 'El tren tiene siempre la preferencia y en la práctica nunca puede detenerse a tiempo: la responsabilidad es toda tuya.' },
        { t: 'list', x: [
          'No cruces si no hay espacio suficiente al otro lado de las vías',
          'Nunca te detengas en el cruce ni justo después de él',
          'No estaciones a menos de 20 metros del cruce',
          'No adelantes en el cruce ni a menos de 200 metros de él',
          'Si ya comenzaste a cruzar y se activan las señales o escuchas el tren, no te detengas: sigue y despeja el cruce'
        ] },
        { t: 'fact', x: 'Es la distancia que necesita para detenerse un tren que marcha a 100 km/h. Por eso la decisión de cruzar o no es siempre de la persona que conduce el vehículo, nunca del tren.', stat: '800 a 1.000 m', note: 'distancia de frenado de un tren a 100 km/h' },
        { t: 'tip', x: 'Si tu vehículo se descompone en un cruce ferroviario, haz salir a todas las personas y, solo si dispones de tiempo antes de que se aproxime un tren, mueve el vehículo para despejar el cruce; si no, sal tú también del cruce.' }
      ]
    }
  ],
  questions: [
    {
      q: '¿Cuál es la velocidad máxima permitida en zonas urbanas?',
      options: ['50 km/h', '60 km/h', '40 km/h', '70 km/h'],
      correct: 0,
      why: 'En la vida real: si te acostumbras a circular a 60 pensando que "da lo mismo", en un paso de cebra necesitarás varios metros más para detenerte. El límite urbano es 50 km/h justamente porque en la ciudad aparecen peatones, ciclistas y cruces en cualquier momento.'
    },
    {
      q: 'En una zona no urbana con una sola pista por sentido, ¿cuál es la velocidad máxima para un vehículo liviano?',
      options: ['100 km/h', '90 km/h', '120 km/h', '80 km/h'],
      correct: 0,
      why: 'En la vida real: los 120 km/h solo rigen cuando hay dos o más pistas por sentido. Si los aplicas en un camino de una pista por sentido, te cruzarás de frente con otros vehículos a una velocidad para la que la vía no está pensada.'
    },
    {
      q: '¿Qué velocidad máxima rige para buses, camiones y transporte escolar en zonas no urbanas?',
      options: ['90 km/h', '100 km/h', '120 km/h', '60 km/h'],
      correct: 0,
      why: 'En la vida real: un bus cargado no frena como un auto, por eso su tope es 90 km/h aunque la vía permita 100 o 120 a los livianos. Si conduces uno de estos vehículos, el velocímetro no te absuelve de esa regla.'
    },
    {
      q: 'En un cruce sin semáforo, sin carabinero y sin señales PARE o Ceda el Paso, ¿a quién cedes el paso?',
      options: [
        'Al vehículo que se aproxima por tu derecha',
        'Al vehículo que viene por tu izquierda',
        'Al vehículo más grande',
        'Al que llegó primero al cruce'
      ],
      correct: 0,
      why: 'En la vida real: en un cruce sin regular manda la regla de la derecha. Creer que el más grande o el más rápido tiene preferencia es la causa típica de los choques laterales en las esquinas de barrio.'
    },
    {
      q: 'Al incorporarte a una rotonda, ¿qué debes hacer?',
      options: [
        'Ceder el paso a los vehículos que circulan por ella',
        'Pasar directo, porque tienes preferencia por venir desde la derecha',
        'Tocar la bocina para anunciarte',
        'Detenerte siempre, aunque no venga nadie'
      ],
      correct: 0,
      why: 'En la vida real: quien ya gira dentro de la rotonda no debe frenar ni desviarse por ti. Si entras creyendo que la derecha te da preferencia, le cortas la trayectoria a otro vehículo y provocas el clásico choque en la salida.'
    },
    {
      q: 'La luz amarilla del semáforo significa:',
      options: [
        'Prevención: detente antes del cruce, salvo que estés tan cerca que frenar sea inseguro',
        'Acelerar para alcanzar a pasar antes de la roja',
        'Ceda el paso solo a los peatones',
        'Paso libre si el cruce está despejado'
      ],
      correct: 0,
      why: 'En la vida real: la amarilla avisa que viene la roja. El error típico es acelerar y entrar al cruce con la luz cambiada, justo cuando los peatones ya empiezan a cruzar. Si te sorprende muy cerca, continúa con precaución, no con velocidad.'
    },
    {
      q: '¿A qué distancia mínima de una señal PARE o Ceda el Paso está prohibido estacionar?',
      options: ['10 metros', '5 metros', '20 metros', '3 metros'],
      correct: 0,
      why: 'En la vida real: si dejas tu auto a 3 metros de un PARE, le tapas la señal a quien se aproxima y provocas que alguien cruce sin detenerse. Los 10 metros protegen la visibilidad de la señal para todos.'
    },
    {
      q: '¿Cuándo está permitido adelantar por la derecha?',
      options: [
        'Cuando el vehículo alcanzado va a virar a la izquierda, o en vías urbanas con tres o más pistas en un mismo sentido',
        'Siempre que quede espacio libre',
        'En autopistas, cuando el vehículo de adelante circula lento por la pista izquierda',
        'Solo cuando un carabinero lo autorice'
      ],
      correct: 0,
      why: 'En la vida real: adelantar por la derecha sorprende al otro conductor en su punto ciego. La ley solo lo permite en dos casos: cuando el de adelante vira a la izquierda o en vías urbanas de tres o más pistas por sentido, maniobra que legalmente se llama sobrepaso.'
    },
    {
      q: '¿A qué distancia de un cruce ferroviario está prohibido adelantar a otro vehículo?',
      options: ['A menos de 20 metros del cruce', 'A menos de 200 metros del cruce', 'A menos de 50 metros del cruce', 'Solo dentro del cruce mismo'],
      correct: 1,
      why: 'En la vida real: un tren que va a 100 km/h necesita entre 800 y 1.000 metros para detenerse, y un adelantamiento cerca del cruce te deja sin margen para reaccionar. Los 20 metros son para el estacionamiento; el adelantamiento se prohíbe a menos de 200.'
    }
  ]
};
