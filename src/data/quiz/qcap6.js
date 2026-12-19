// src/data/quiz/qcap6.js
// Quiz — Capítulo 6: Normas de circulación (CONASET 2026)
// cap6-q1 a cap6-q9: preguntas del capítulo · cap6-q10 y cap6-q11: situacionales

export const quizCap6 = [
  {
    id: 'cap6-q1',
    chapter: 'cap6',
    difficulty: 1,
    q: '¿Cuál es la velocidad máxima permitida en zonas urbanas?',
    options: ['50 km/h', '60 km/h', '40 km/h', '70 km/h'],
    correct: 0,
    why: 'En la vida real: si te acostumbras a circular a 60 pensando que "da lo mismo", en un paso de cebra necesitarás varios metros más para detenerte. El límite urbano es 50 km/h justamente porque en la ciudad aparecen peatones, ciclistas y cruces en cualquier momento.',
    hint: 'Piensa en una avenida de barrio con colegios y pasos de cebra.'
  },
  {
    id: 'cap6-q2',
    chapter: 'cap6',
    difficulty: 1,
    q: 'En una zona no urbana con una sola pista por sentido, ¿cuál es la velocidad máxima para un vehículo liviano?',
    options: ['100 km/h', '90 km/h', '120 km/h', '80 km/h'],
    correct: 0,
    why: 'En la vida real: los 120 km/h solo rigen cuando hay dos o más pistas por sentido. Si los aplicas en un camino de una pista por sentido, te cruzarás de frente con otros vehículos a una velocidad para la que la vía no está pensada.',
    hint: 'No confundas con las vías de dos o más pistas por sentido.'
  },
  {
    id: 'cap6-q3',
    chapter: 'cap6',
    difficulty: 2,
    q: '¿Qué velocidad máxima rige para buses, camiones y transporte escolar en zonas no urbanas?',
    options: ['90 km/h', '100 km/h', '120 km/h', '60 km/h'],
    correct: 0,
    why: 'En la vida real: un bus cargado no frena como un auto, por eso su tope es 90 km/h aunque la vía permita 100 o 120 a los livianos. Si conduces uno de estos vehículos, el velocímetro no te absuelve de esa regla.',
    hint: 'Estos vehículos pesan más y frenan en más metros.'
  },
  {
    id: 'cap6-q4',
    chapter: 'cap6',
    difficulty: 1,
    q: 'En un cruce sin semáforo, sin carabinero y sin señales PARE o Ceda el Paso, ¿a quién cedes el paso?',
    options: [
      'Al vehículo que se aproxima por tu derecha',
      'Al vehículo que viene por tu izquierda',
      'Al vehículo más grande',
      'Al que llegó primero al cruce'
    ],
    correct: 0,
    why: 'En la vida real: en un cruce sin regular manda la regla de la derecha. Creer que el más grande o el más rápido tiene preferencia es la causa típica de los choques laterales en las esquinas de barrio.',
    hint: 'Recuerda la regla de la derecha.'
  },
  {
    id: 'cap6-q5',
    chapter: 'cap6',
    difficulty: 1,
    q: 'Al incorporarte a una rotonda, ¿qué debes hacer?',
    options: [
      'Ceder el paso a los vehículos que circulan por ella',
      'Pasar directo, porque tienes preferencia por venir desde la derecha',
      'Tocar la bocina para anunciarte',
      'Detenerte siempre, aunque no venga nadie'
    ],
    correct: 0,
    why: 'En la vida real: quien ya gira dentro de la rotonda no debe frenar ni desviarse por ti. Si entras creyendo que la derecha te da preferencia, le cortas la trayectoria a otro vehículo y provocas el clásico choque en la salida.',
    hint: 'Quien ya circula dentro de la rotonda tiene la preferencia.'
  },
  {
    id: 'cap6-q6',
    chapter: 'cap6',
    difficulty: 1,
    q: 'La luz amarilla del semáforo significa:',
    options: [
      'Prevención: detente antes del cruce, salvo que estés tan cerca que frenar sea inseguro',
      'Acelerar para alcanzar a pasar antes de la roja',
      'Ceda el paso solo a los peatones',
      'Paso libre si el cruce está despejado'
    ],
    correct: 0,
    why: 'En la vida real: la amarilla avisa que viene la roja. El error típico es acelerar y entrar al cruce con la luz cambiada, justo cuando los peatones ya empiezan a cruzar. Si te sorprende muy cerca, continúa con precaución, no con velocidad.',
    hint: 'La amarilla no es "apúrate": es "prepárate".'
  },
  {
    id: 'cap6-q7',
    chapter: 'cap6',
    difficulty: 2,
    q: '¿A qué distancia mínima de una señal PARE o Ceda el Paso está prohibido estacionar?',
    options: ['10 metros', '5 metros', '20 metros', '3 metros'],
    correct: 0,
    why: 'En la vida real: si dejas tu auto a 3 metros de un PARE, le tapas la señal a quien se aproxima y provocas que alguien cruce sin detenerse. Los 10 metros protegen la visibilidad de la señal para todos.',
    hint: 'Piensa en qué necesita ver quien se aproxima a la señal.'
  },
  {
    id: 'cap6-q8',
    chapter: 'cap6',
    difficulty: 2,
    q: '¿Cuándo está permitido adelantar por la derecha?',
    options: [
      'Cuando el vehículo alcanzado va a virar a la izquierda, o en vías urbanas con tres o más pistas en un mismo sentido',
      'Siempre que quede espacio libre',
      'En autopistas, cuando el vehículo de adelante circula lento por la pista izquierda',
      'Solo cuando un carabinero lo autorice'
    ],
    correct: 0,
    why: 'En la vida real: adelantar por la derecha sorprende al otro conductor en su punto ciego. La ley solo lo permite en dos casos: cuando el de adelante vira a la izquierda o en vías urbanas de tres o más pistas por sentido, maniobra que legalmente se llama sobrepaso.',
    hint: 'Hay solo dos excepciones legales.'
  },
  {
    id: 'cap6-q9',
    chapter: 'cap6',
    difficulty: 1,
    q: '¿A qué distancia de un cruce ferroviario está prohibido adelantar a otro vehículo?',
    options: [
      'A menos de 20 metros del cruce',
      'A menos de 200 metros del cruce',
      'A menos de 50 metros del cruce',
      'Solo dentro del cruce mismo'
    ],
    correct: 1,
    why: 'En la vida real: un tren que va a 100 km/h necesita entre 800 y 1.000 metros para detenerse, y un adelantamiento cerca del cruce te deja sin margen para reaccionar. Los 20 metros son para el estacionamiento; el adelantamiento se prohíbe a menos de 200.',
    hint: 'El tren nunca puede frenar a tiempo: piensa en la distancia que necesita.'
  },
  {
    id: 'cap6-q10',
    chapter: 'cap6',
    difficulty: 3,
    q: 'Llueve y circulas por una avenida urbana a 50 km/h. Un semáforo a unos 40 metros cambia a amarillo. ¿Qué haces?',
    options: [
      'Freno con suavidad y me detengo antes de la línea de detención, porque con el pavimento mojado la frenada se alarga',
      'Acelero para alcanzar a pasar antes de la roja',
      'Mantengo la velocidad: la amarilla permite pasar si estoy cerca del cruce',
      'Freno a fondo de inmediato y me detengo donde alcance'
    ],
    correct: 0,
    why: 'En la vida real: en asfalto mojado los neumáticos pierden adherencia y la distancia de detención crece. Quien acelera contra la amarilla llega a la roja con velocidad y no alcanza a parar. La maniobra correcta es frenar con suavidad y anticipación, contando con que el pavimento no coopera.',
    hint: 'Piensa en la adherencia: mojado no es igual a seco.'
  },
  {
    id: 'cap6-q11',
    chapter: 'cap6',
    difficulty: 3,
    q: 'Tienes luz verde y vas a virar a la derecha, pero un peatón está cruzando por el paso peatonal hacia el que te diriges. ¿Qué haces?',
    options: [
      'Cedo el paso al peatón y espero a que termine de cruzar',
      'Avanzo despacio: el peatón puede apurar el paso',
      'Toco la bocina para avisarle que voy pasando',
      'Sigo de largo, porque el semáforo me da el paso a mí'
    ],
    correct: 0,
    why: 'En la vida real: aunque enfrentes luz verde, al virar pierdes la preferencia: los peatones que cruzan con luz verde tienen prioridad, y un atropello "con luz a favor" no exime de responsabilidad. El viraje se hace solo cuando el paso peatonal queda libre.',
    hint: 'Al virar, nunca tienes preferencia sobre el peatón.'
  }
];
