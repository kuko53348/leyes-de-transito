// src/data/chapters/cap3.js
// Capítulo 3 — Convivencia Vial (CONASET 2026, págs. 33-35)

export const cap3 = {
  id: 'cap3',
  number: 3,
  title: 'Convivencia Vial',
  tagline: 'La vía es un espacio de convivencia: valores, percepción del riesgo y el principio de confianza que hace posible el tránsito.',
  icon: 'group',
  image: 'assets/chapters/cap3.webp',
  minutes: 4,
  sections: [
    {
      title: 'Educación Vial y percepción del riesgo',
      blocks: [
        {
          t: 'p',
          x: 'Una buena Convivencia Vial es aquella en que quienes conducen, los peatones y las personas pasajeras se respetan entre sí, en una interacción armoniosa y segura. Para lograrlo, todas las personas necesitan un nivel adecuado de Educación Vial.'
        },
        {
          t: 'lead',
          x: 'La Educación Vial es la adquisición de valores imprescindibles para la conducción: respeto a tu vida y la de las demás personas, solidaridad, comprensión, perdón y tolerancia.'
        },
        {
          t: 'p',
          x: 'También es la incorporación de normas de comportamiento —la Ley de Tránsito— y el conocimiento del catálogo de señales que afectan al tránsito. La meta de la Seguridad Vial es la eliminación total de los siniestros, partiendo por reducirlos y minimizar sus consecuencias.'
        },
        {
          t: 'fact',
          x: 'de los siniestros de tránsito con víctimas son producto de fallas humanas: errores de personas conductoras con una equivocada percepción del riesgo.',
          stat: '~90%',
          note: 'La percepción del riesgo suele estar por debajo del riesgo real: es subjetiva y poco realista, lo que hace que el riesgo percibido sea prácticamente nulo.'
        },
        {
          t: 'p',
          x: 'El primer paso para combatir la siniestralidad es eliminar la idea de que "los siniestros de tránsito solo le ocurren a los demás". La imprudencia y la falta de práctica de quienes conducen son el mayor riesgo a la hora de conducir.'
        },
        {
          t: 'tip',
          x: 'Circular a exceso de velocidad o adelantar donde no se debe no es "demostrar habilidad": es exponer a las demás personas. No respetar una luz roja o un paso de peatones no solo es una infracción: es atentar contra la Convivencia Vial.'
        }
      ]
    },
    {
      title: 'El principio de confianza',
      blocks: [
        {
          t: 'p',
          x: 'Las vías conforman el Entorno Vial, que es mucho más que calles y carreteras: es un espacio de convivencia social en el que se desarrollan las personas. Los vehículos los conducen personas, las vías las usan personas, y todas esas personas son, en realidad, el tránsito.'
        },
        {
          t: 'lead',
          x: 'Sin el principio de confianza no se podría salir a la calle: si no confiaras en que las demás personas cumplirán su rol, nadie se atrevería a conducir.'
        },
        {
          t: 'p',
          x: 'Al circular, se espera que todas y todos respeten su sentido de circulación y no invadan el tuyo, que respeten los semáforos y que cedan el paso cuando corresponde. Quien se pasa una luz roja no desconoce su significado ni las sanciones: con esa conducta debilita el principio de confianza que hace posible el tránsito ordenado.'
        },
        {
          t: 'list',
          x: [
            'Alcohol y drogas, que disminuyen las facultades para conducir.',
            'Velocidad inadecuada, presente en la cuarta parte de los siniestros con víctimas.',
            'Distracciones: una de las principales causas de siniestros.',
            'Fatiga, sueño o somnolencia, fármacos y situaciones de estrés.'
          ]
        },
        {
          t: 'tip',
          x: 'No te engañes con la impunidad: aunque no siempre te fiscalicen y sancionen, una imprudencia puede desencadenar un siniestro en el que tú y otras personas resulten afectadas.'
        }
      ]
    },
    {
      title: 'Claves para convivir en la vía',
      blocks: [
        {
          t: 'p',
          x: 'La precaución es el principio fundamental en la conducción de un vehículo. Todas las personas pueden equivocarse: por eso debes estar pendiente de las condiciones del tránsito, practicando la conducción defensiva y preventiva.'
        },
        {
          t: 'lead',
          x: 'En el Entorno Vial, la solidaridad es la mejor virtud que se puede tener al volante: ceder el paso, dejar espacio para que te adelanten y considerar a las y los usuarios vulnerables.'
        },
        {
          t: 'list',
          x: [
            'Recuerda siempre ver y ser visible: la prevención es tu principal defensa.',
            'Mantén una distancia suficiente y prudente con los demás vehículos y usuarios.',
            'No des por hecho que las demás personas se dieron cuenta de tu presencia: conduce a la defensiva.',
            'Respeta siempre las normas del tránsito y aprende su significado.',
            'Mantén tu vehículo en perfecto estado y conduce solo en buenas condiciones físicas y mentales.',
            'Usa siempre el cinturón y asegúrate de que quienes te acompañan también lo usen.',
            'Conduce a una velocidad adecuada y segura, que te permita reaccionar a tiempo: tu prisa no debe poner en riesgo vidas.',
            'Concéntrate solo en la conducción y adapta tu conducción a las condiciones climáticas, ambientales y del pavimento.'
          ]
        },
        {
          t: 'tip',
          x: 'Sé una persona considerada y amable con las demás personas usuarias de la vía, y no conviertas el viaje en un momento de molestia o angustia: la actitud tranquila te ayuda a conducir mejor.'
        }
      ]
    }
  ],
  questions: [
    {
      q: '¿Qué es la Educación Vial?',
      options: [
        'Un examen que se rinde una sola vez para obtener la licencia.',
        'La adquisición de valores, normas de comportamiento y conocimiento de las señales para contribuir a la Seguridad Vial.',
        'Un curso obligatorio solo para conductores profesionales.',
        'El estudio de la mecánica del vehículo.'
      ],
      correct: 1,
      why: 'En la vida real: la Educación Vial inculca hábitos y actitudes —respeto, solidaridad, comprensión, perdón y tolerancia—, la incorporación de la Ley de Tránsito y el conocimiento de las señales. No termina con la licencia: se practica en cada viaje.'
    },
    {
      q: 'La meta de la Seguridad Vial es:',
      options: [
        'La eliminación total de los siniestros de tránsito, partiendo por reducirlos y minimizar sus consecuencias.',
        'Mantener el número de siniestros por debajo del año anterior.',
        'Que solo mueran quienes no respetan las normas.',
        'Reducir los siniestros solo en las autopistas.'
      ],
      correct: 0,
      why: 'En la vida real: la meta es cero muertes y cero lesiones graves. No es una utopía: es la dirección del trabajo. Cada conducta segura tuya —respetar la velocidad, no beber, usar cinturón— es un paso en esa dirección.'
    },
    {
      q: 'La percepción del riesgo de la mayoría de las personas conductoras suele ser:',
      options: [
        'Exacta: todas saben el riesgo real que corren.',
        'Exagerada: por eso conducen con demasiado miedo.',
        'Subjetiva y poco realista, por debajo del riesgo real.',
        'Irrelevante: no influye en la siniestralidad.'
      ],
      correct: 2,
      why: 'En la vida real: quien se cree inmune conduce con menos cuidado, y por eso cerca del 90% de los siniestros con víctimas responde a fallas humanas con una equivocada percepción del riesgo. El primer paso es eliminar la idea de que "solo le ocurre a los demás".'
    },
    {
      q: 'El principio de confianza en el tránsito consiste en:',
      options: [
        'Confiarse en que los siniestros solo les ocurren a los demás.',
        'Esperar que cada integrante del tránsito cumpla su papel respetando las normas de convivencia y comportamiento vial.',
        'Confiar en que el vehículo frena solo en una emergencia.',
        'Confiar en que Carabineros siempre está fiscalizando.'
      ],
      correct: 1,
      why: 'En la vida real: sin ese principio nadie se atrevería a conducir: al circular, esperas que respeten su sentido de circulación, los semáforos y las prioridades. Por eso, pasarse una luz roja no es solo una infracción: debilita la confianza que hace posible el tránsito.'
    },
    {
      q: '¿Qué proporción de los siniestros con víctimas es producto de fallas humanas?',
      options: [
        'Cerca del 90%.',
        'Cerca del 50%.',
        'Cerca del 25%.',
        'Menos del 10%.'
      ],
      correct: 0,
      why: 'En la vida real: casi todos los siniestros con víctimas nacen de un error humano evitable. Esa cifra no es para culpar: es la prueba de que la mayoría de los siniestros se pueden prevenir con la conducta correcta.'
    },
    {
      q: 'La velocidad inadecuada está presente en:',
      options: [
        'La cuarta parte de los siniestros con víctimas.',
        'Menos del 5% de los siniestros.',
        'Solo en los siniestros de carretera.',
        'Todos los siniestros, sin excepción.'
      ],
      correct: 0,
      why: 'En la vida real: uno de cada cuatro siniestros con víctimas tiene la velocidad inadecuada entre sus causas. Es un factor que tú controlas por completo: la vía pone el límite, pero la decisión de respetarlo es tuya.'
    },
    {
      q: '¿Cuál es el principio fundamental en la conducción de un vehículo?',
      options: [
        'La velocidad: llegar cuanto antes.',
        'La destreza: demostrar habilidad al volante.',
        'La precaución: todas las personas pueden equivocarse.',
        'La confianza: los demás siempre respetarán las normas.'
      ],
      correct: 2,
      why: 'En la vida real: admitir que todas las personas pueden cometer errores —tú también— es lo que te mantiene pendiente del tránsito y practicando la conducción defensiva y preventiva. La destreza sin precaución es exactamente la conducta imprudente que pone en riesgo a los demás.'
    },
    {
      q: '¿Qué significa "conducir a la defensiva"?',
      options: [
        'Conducir agresivamente para imponer tu prioridad.',
        'No dar por hecho que las demás personas te vieron: procurar ver y ser visible, con distancia prudente.',
        'Conducir lento en cualquier circunstancia.',
        'Usar la bocina para advertir cada maniobra.'
      ],
      correct: 1,
      why: 'En la vida real: la prevención es tu principal defensa. No asumas que te vieron: busca el contacto visual, mantén distancia suficiente y adapta tu velocidad al clima, al camino y al tránsito. La prioridad no te protege del error ajeno; la anticipación sí.'
    }
  ]
};
