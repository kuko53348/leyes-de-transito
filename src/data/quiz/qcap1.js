// src/data/quiz/qcap1.js
// Banco de preguntas del Capítulo 1 — Los siniestros de tránsito (CONASET 2026)
// cap1-q1 a cap1-q8: preguntas del capítulo · cap1-q9 y cap1-q10: situacionales

export const quizCap1 = [
  {
    id: 'cap1-q1',
    chapter: 'cap1',
    difficulty: 2,
    q: '¿Por qué se habla de "siniestro" de tránsito y no de "accidente"?',
    options: [
      'Porque es un suceso casual e impredecible, donde nadie tiene responsabilidad.',
      'Porque se conocen las conductas y condiciones que lo provocan, y sus consecuencias pueden prevenirse.',
      'Porque es un término más moderno, sin diferencias de significado.',
      'Porque "accidente" solo se usa cuando hay personas fallecidas.'
    ],
    correct: 1,
    why: 'En la vida real: si chocas por ir revisando el celular, no fue mala suerte: fue una conducta evitable que tú controlabas. Por eso se habla de siniestro, para relevar la responsabilidad de cada persona usuaria de la vía y no tratarlo como un hecho azaroso.',
    hint: 'Piensa si el siniestro es fruto del azar o de conductas que se pueden prevenir.'
  },
  {
    id: 'cap1-q2',
    chapter: 'cap1',
    difficulty: 1,
    q: 'Según las estadísticas en Chile, la mayor cantidad de siniestros ocurre en:',
    options: [
      'Carreteras y autopistas fuera de áreas urbanas.',
      'Zonas rurales con poco flujo vehicular.',
      'Vías urbanas, principalmente en cruces e intersecciones.',
      'Autopistas urbanas concesionadas.'
    ],
    correct: 2,
    why: 'En la vida real: cerca del 80% de los siniestros ocurre en la ciudad y la mayoría en los cruces. Al acercarte a una intersección, aunque vayas por una calle conocida a poca velocidad, baja la velocidad y mira a ambos lados: es ahí donde más se choca.',
    hint: 'El dato clave: cerca del 80% ocurre en la ciudad, sobre todo en cruces.'
  },
  {
    id: 'cap1-q3',
    chapter: 'cap1',
    difficulty: 2,
    q: '¿Cuál es el principio ético del enfoque Sistema Seguro o Visión Cero?',
    options: [
      'Que los siniestros son inevitables y solo se puede reducir su número.',
      'Que ninguna muerte ni lesión grave en el tránsito es aceptable.',
      'Que la responsabilidad recae solo en quien conduce.',
      'Que el error humano se elimina con más fiscalización.'
    ],
    correct: 1,
    why: 'En la vida real: Visión Cero parte de que todas las personas cometemos errores y reparte la responsabilidad entre quienes diseñan las vías, quienes fabrican los vehículos y quienes los usan. Si te pasas un semáforo en rojo, el sistema intenta que tu error no termine en una muerte, pero tu parte del compromiso sigue siendo insustituible.',
    hint: 'Recuerda el principio ético de la Visión Cero.'
  },
  {
    id: 'cap1-q4',
    chapter: 'cap1',
    difficulty: 1,
    q: 'Aproximadamente, ¿cuántas personas fallecen cada año en Chile por siniestros de tránsito?',
    options: [
      'Alrededor de 1.600 personas',
      'Alrededor de 500 personas',
      'Alrededor de 8.000 personas',
      'Alrededor de 20.000 personas'
    ],
    correct: 0,
    why: 'En la vida real: son entre 4 y 5 muertes diarias en las vías públicas, y en promedio 450 de ellas son personas atropelladas. Cada una de esas cifras tiene nombre, familia y cerca de 100 personas cercanas que sufren su pérdida.',
    hint: 'Son entre 4 y 5 muertes diarias: calcula cuánto da al año.'
  },
  {
    id: 'cap1-q5',
    chapter: 'cap1',
    difficulty: 2,
    q: 'La falla humana está presente en:',
    options: [
      'Más del 90% de los siniestros de tránsito.',
      'Alrededor de la mitad de los siniestros.',
      'Solo en un tercio de los siniestros.',
      'Menos del 10% de los siniestros.'
    ],
    correct: 0,
    why: 'En la vida real: que el error humano esté en más del 90% de los siniestros significa que casi todos eran evitables con una conducta distinta. La vía, el auto y la suerte pesan poco al lado de la decisión de quien conduce.',
    hint: 'Casi todos los siniestros se explican por conductas humanas.'
  },
  {
    id: 'cap1-q6',
    chapter: 'cap1',
    difficulty: 2,
    q: '¿Quiénes se ven más involucrados como personas conductoras fallecidas en Chile?',
    options: [
      'Jóvenes de 18 a 29 años, en su mayoría varones.',
      'Personas mayores de 60 años, en su mayoría mujeres.',
      'Personas de 40 a 50 años en partes iguales.',
      'Conductores profesionales de camiones.'
    ],
    correct: 0,
    why: 'En la vida real: cerca del 29% de las personas conductoras fallecidas son jóvenes de 18 a 29 años, y cerca del 79% son varones. Si estás en ese grupo, esta estadística habla directamente de ti: no eres la excepción que no le pasa nada.',
    hint: 'El grupo de mayor riesgo es el de los adultos jóvenes.'
  },
  {
    id: 'cap1-q7',
    chapter: 'cap1',
    difficulty: 1,
    q: 'Un peatón atropellado a 30 km/h o menos tiene:',
    options: [
      'Menos del 50% de posibilidades de sobrevivir.',
      '90% de posibilidades de sobrevivir.',
      '25% de posibilidades de sobrevivir.',
      'Las mismas posibilidades que a 60 km/h.'
    ],
    correct: 1,
    why: 'En la vida real: la velocidad del vehículo decide el desenlace del peatón. Pasar de 30 a 50 km/h multiplica por ocho la probabilidad de que el atropello sea mortal. Por eso, donde hay peatones, la velocidad baja no es una molestia: es la diferencia entre la vida y la muerte.',
    hint: 'Revisa qué probabilidad de sobrevivir tiene el peatón según la velocidad del impacto.'
  },
  {
    id: 'cap1-q8',
    chapter: 'cap1',
    difficulty: 2,
    q: '¿Cuándo se concentra la mayor siniestralidad en Chile?',
    options: [
      'Los fines de semana, de noche y de madrugada, pese al menor flujo de vehículos.',
      'Los días laborales en hora punta, cuando hay más vehículos.',
      'Las mañanas de lunes, por el regreso a clases.',
      'Los mediodías de verano, por el calor.'
    ],
    correct: 0,
    why: 'En la vida real: circulan menos vehículos, pero hay más alcohol, más sueño y más velocidad. Si puedes, evita conducir de madrugada; y nunca lo hagas después de haber bebido, por poco que haya sido.',
    hint: 'El riesgo no depende de cuántos vehículos circulan, sino de cómo.'
  },
  {
    id: 'cap1-q9',
    chapter: 'cap1',
    difficulty: 3,
    q: 'Tu amigo te invita a "estirar las piernas" del auto a toda velocidad en una carretera, a las 3 de la madrugada. ¿Qué haces?',
    options: [
      'Aceptas: a esa hora casi no hay tránsito, así que es más seguro.',
      'No aceptas: la noche y la madrugada concentran la mayor siniestralidad, y a esa hora el riesgo es máximo.',
      'Aceptas, pero le pides conducir a él porque tiene más experiencia.',
      'Vas como copiloto sin cinturón para "sentir la velocidad".'
    ],
    correct: 1,
    why: 'En la vida real: los fines de semana, la noche y la madrugada concentran la mayor cantidad de siniestros pese al menor flujo de vehículos: hay más alcohol, más sueño y más velocidad. La carretera vacía no es una pista de pruebas: es el escenario donde más gente muere.',
    hint: 'El menor tránsito no hace la vía más segura: la estadística dice lo contrario.'
  },
  {
    id: 'cap1-q10',
    chapter: 'cap1',
    difficulty: 3,
    q: 'Circulas a 50 km/h por una calle con casas y peatones. Un niño aparece corriendo tras una pelota, a unos 30 metros. ¿Qué haces?',
    options: [
      'Freno con decisión y, desde ahora, circulo más lento por la zona: a 30 km/h o menos el niño tendría 90% de posibilidades de sobrevivir si lo alcanzo.',
      'Sigo a la misma velocidad: voy dentro del límite urbano.',
      'Toco la bocina para que el niño se detenga.',
      'Esquivo al niño acelerando para pasar antes que él llegue a la calzada.'
    ],
    correct: 0,
    why: 'En la vida real: la velocidad decide el desenlace. A 45 km/h o más, el peatón tiene menos del 50% de posibilidades de sobrevivir, y pasar de 30 a 50 km/h multiplica por ocho la probabilidad de matarlo. Donde hay niños, casas y accesos, el límite de 50 es el techo, no la meta.',
    hint: 'Piensa en la probabilidad de sobrevivir del peatón según tu velocidad.'
  }
];
