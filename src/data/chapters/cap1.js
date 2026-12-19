// src/data/chapters/cap1.js
// Capítulo 1 — Los siniestros de tránsito (CONASET 2026, págs. 6-10)

export const cap1 = {
  id: 'cap1',
  number: 1,
  title: 'Los siniestros de tránsito',
  tagline: 'Los siniestros no son accidentes: entiende sus causas, las cifras de Chile y el sistema que se diseña para que nadie muera en la vía.',
  icon: 'warning',
  image: 'assets/chapters/cap1.webp',
  minutes: 5,
  sections: [
    {
      title: '¿Accidente o siniestro?',
      blocks: [
        {
          t: 'p',
          x: 'Llamar "accidente" a un choque es un error: la palabra describe un suceso eventual del que involuntariamente resulta un daño, algo casual e impredecible. Pero los siniestros de tránsito tienen poco de azarosos. Se han estudiado las conductas y condiciones en que quien conduce tiene más probabilidades de provocarlos, y por eso se puede trabajar en reducir sus consecuencias.'
        },
        {
          t: 'lead',
          x: 'Si fueran accidentales, no podríamos explicar por qué aumentan cuando llueve, por qué hay más fallecidos de noche —cuando circulan menos vehículos— o por qué quienes beben alcohol sufren más siniestros.'
        },
        {
          t: 'p',
          x: 'Conducir implica responsabilidad colectiva: ¿es una "decisión personal" manejar en estado de ebriedad o sin cinturón? No, porque si esa persona sufre un siniestro nos afecta a todas y todos, ya que pagamos directa o indirectamente su decisión.'
        },
        {
          t: 'fact',
          x: 'personas fallecen cada día en el mundo por siniestros de tránsito: la primera causa de muerte en personas jóvenes.',
          stat: '3.000',
          note: 'La OMS lo califica como problema prioritario de salud pública. En Chile es la primera causa de muerte entre 1 y 14 años, y la segunda entre 15 y 29.'
        },
        {
          t: 'fact',
          x: 'del PIB de Chile se destina a los costos de los siniestros de tránsito.',
          stat: '2%',
          note: 'Cada persona paga en promedio poco más de 6 millones de pesos al año. Además, por cada persona fallecida, cerca de 100 personas cercanas sufren su pérdida.'
        }
      ]
    },
    {
      title: 'Chile en cifras',
      blocks: [
        {
          t: 'p',
          x: 'Cada año se registran en Chile más de 82.000 siniestros de tránsito y fallecen alrededor de 1.600 personas: entre 4 y 5 muertes diarias en las vías públicas. En promedio, 450 de esas personas son atropelladas.'
        },
        {
          t: 'fact',
          x: 'de los siniestros en Chile ocurre en vías urbanas, la mayoría en cruces e intersecciones.',
          stat: '80%',
          note: 'En carreteras y zonas rurales se produce solo un 20% de los siniestros, pero con consecuencias más graves: ahí se concentra la mayor parte de las personas fallecidas.'
        },
        {
          t: 'p',
          x: 'La velocidad decide el desenlace: un peatón tiene 90% de posibilidades de sobrevivir a un impacto a 30 km/h o menos, pero menos del 50% si el choque es a 45 km/h o más. La probabilidad de morir atropellado se multiplica por ocho cuando la velocidad sube de 30 a 50 km/h.'
        },
        {
          t: 'p',
          x: 'La falla humana está presente en más del 90% de los siniestros. Quienes más se ven involucrados son jóvenes de 18 a 29 años, cerca del 29% de las personas conductoras fallecidas. Cerca del 79% de ellas son varones.'
        },
        {
          t: 'tip',
          x: 'Los fines de semana, la noche y la madrugada concentran la mayor siniestralidad, pese al menor flujo de vehículos. Si puedes, evita conducir de madrugada; y nunca lo hagas después de haber bebido alcohol.'
        }
      ]
    },
    {
      title: 'Sistema Seguro',
      blocks: [
        {
          t: 'p',
          x: 'Desde 2017, la Política Nacional de Seguridad de Tránsito de Chile se alinea con el enfoque Sistema Seguro, conocido mundialmente como Visión Cero. Su principio ético es que las muertes y lesiones graves en el tránsito son inaceptables, y el sistema debe diseñarse para que nadie pierda la vida ni resulte gravemente herido.'
        },
        {
          t: 'lead',
          x: 'Errar es humano: el sistema asume que todas las personas cometemos errores y se diseña para que una equivocación no se pague con una vida.'
        },
        {
          t: 'list',
          x: [
            'Las personas cometemos errores que pueden derivar en un siniestro de tránsito.',
            'La responsabilidad es compartida: quienes diseñan, construyen, administran y usan las vías y los vehículos, y quienes atienden después del siniestro.',
            'Todos los componentes del sistema deben estar fortalecidos: si uno falla, los demás siguen protegiendo a las personas.',
            'El cuerpo humano tiene una capacidad limitada para soportar las fuerzas de un impacto.'
          ]
        },
        {
          t: 'tip',
          x: 'Tú eres parte del sistema: respetar la velocidad, no beber y usar el cinturón son capas de protección que evitan que un error humano se transforme en una muerte.'
        }
      ]
    }
  ],
  questions: [
    {
      q: '¿Por qué se habla de "siniestro" de tránsito y no de "accidente"?',
      options: [
        'Porque es un suceso casual e impredecible, donde nadie tiene responsabilidad.',
        'Porque se conocen las conductas y condiciones que lo provocan, y sus consecuencias pueden prevenirse.',
        'Porque es un término más moderno, sin diferencias de significado.',
        'Porque "accidente" solo se usa cuando hay personas fallecidas.'
      ],
      correct: 1,
      why: 'En la vida real: si chocas por ir revisando el celular, no fue mala suerte: fue una conducta evitable que tú controlabas. Por eso se habla de siniestro, para relevar la responsabilidad de cada persona usuaria de la vía y no tratarlo como un hecho azaroso.'
    },
    {
      q: 'Según las estadísticas en Chile, la mayor cantidad de siniestros ocurre en:',
      options: [
        'Carreteras y autopistas fuera de áreas urbanas.',
        'Zonas rurales con poco flujo vehicular.',
        'Vías urbanas, principalmente en cruces e intersecciones.',
        'Autopistas urbanas concesionadas.'
      ],
      correct: 2,
      why: 'En la vida real: cerca del 80% de los siniestros ocurre en la ciudad y la mayoría en los cruces. Al acercarte a una intersección, aunque vayas por una calle conocida a poca velocidad, baja la velocidad y mira a ambos lados: es ahí donde más se choca.'
    },
    {
      q: '¿Cuál es el principio ético del enfoque Sistema Seguro o Visión Cero?',
      options: [
        'Que los siniestros son inevitables y solo se puede reducir su número.',
        'Que ninguna muerte ni lesión grave en el tránsito es aceptable.',
        'Que la responsabilidad recae solo en quien conduce.',
        'Que el error humano se elimina con más fiscalización.'
      ],
      correct: 1,
      why: 'En la vida real: Visión Cero parte de que todas las personas cometemos errores y reparte la responsabilidad entre quienes diseñan las vías, quienes fabrican los vehículos y quienes los usan. Si te pasas un semáforo en rojo, el sistema intenta que tu error no termine en una muerte, pero tu parte del compromiso sigue siendo insustituible.'
    },
    {
      q: 'Aproximadamente, ¿cuántas personas fallecen cada año en Chile por siniestros de tránsito?',
      options: [
        'Alrededor de 1.600 personas',
        'Alrededor de 500 personas',
        'Alrededor de 8.000 personas',
        'Alrededor de 20.000 personas'
      ],
      correct: 0,
      why: 'En la vida real: son entre 4 y 5 muertes diarias en las vías públicas, y en promedio 450 de ellas son personas atropelladas. Cada una de esas cifras tiene nombre, familia y cerca de 100 personas cercanas que sufren su pérdida.'
    },
    {
      q: 'La falla humana está presente en:',
      options: [
        'Más del 90% de los siniestros de tránsito.',
        'Alrededor de la mitad de los siniestros.',
        'Solo en un tercio de los siniestros.',
        'Menos del 10% de los siniestros.'
      ],
      correct: 0,
      why: 'En la vida real: que el error humano esté en más del 90% de los siniestros significa que casi todos eran evitables con una conducta distinta. La vía, el auto y la suerte pesan poco al lado de la decisión de quien conduce.'
    },
    {
      q: '¿Quiénes se ven más involucrados como personas conductoras fallecidas en Chile?',
      options: [
        'Jóvenes de 18 a 29 años, en su mayoría varones.',
        'Personas mayores de 60 años, en su mayoría mujeres.',
        'Personas de 40 a 50 años en partes iguales.',
        'Conductores profesionales de camiones.'
      ],
      correct: 0,
      why: 'En la vida real: cerca del 29% de las personas conductoras fallecidas son jóvenes de 18 a 29 años, y cerca del 79% son varones. Si estás en ese grupo, esta estadística habla directamente de ti: no eres la excepción que no le pasa nada.'
    },
    {
      q: 'Un peatón atropellado a 30 km/h o menos tiene:',
      options: [
        'Menos del 50% de posibilidades de sobrevivir.',
        '90% de posibilidades de sobrevivir.',
        '25% de posibilidades de sobrevivir.',
        'Las mismas posibilidades que a 60 km/h.'
      ],
      correct: 1,
      why: 'En la vida real: la velocidad del vehículo decide el desenlace del peatón. Pasar de 30 a 50 km/h multiplica por ocho la probabilidad de que el atropello sea mortal. Por eso, donde hay peatones, la velocidad baja no es una molestia: es la diferencia entre la vida y la muerte.'
    },
    {
      q: '¿Cuándo se concentra la mayor siniestralidad en Chile?',
      options: [
        'Los fines de semana, de noche y de madrugada, pese al menor flujo de vehículos.',
        'Los días laborales en hora punta, cuando hay más vehículos.',
        'Las mañanas de lunes, por el regreso a clases.',
        'Los mediodías de verano, por el calor.'
      ],
      correct: 0,
      why: 'En la vida real: circulan menos vehículos, pero hay más alcohol, más sueño y más velocidad. Si puedes, evita conducir de madrugada; y nunca lo hagas después de haber bebido, por poco que haya sido.'
    }
  ]
};
