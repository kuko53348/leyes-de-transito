// src/data/chapters/cap5.js
// Capítulo 5 — Las y los usuarios vulnerables (CONASET 2026, págs. 68-76)

export const cap5 = {
  id: 'cap5',
  number: 5,
  title: 'Las y los usuarios vulnerables',
  tagline: 'Cómo cuidar a peatones, ciclistas, motociclistas y a las niñas y niños que llevas a bordo',
  icon: 'elderly',
  image: 'assets/chapters/cap5.webp',
  minutes: 8,
  sections: [
    {
      title: 'Peatones: la zona de incertidumbre',
      blocks: [
        {
          t: 'p',
          x: 'Si bien todas las personas usuarias de las vías públicas están propensas a sufrir un siniestro de tránsito, hay algunas más vulnerables que otras: niñas y niños, peatones en general (en particular las personas mayores), ciclistas y motociclistas, entre otras. Al volante te enfrentas a la zona de incertidumbre: el espacio que rodea a cada peatón cuando circula por la vía, donde su comportamiento es más impredecible y difícil de anticipar.'
        },
        {
          t: 'lead',
          x: 'Estar siempre alerta y anticiparte a las posibles infracciones de las y los peatones es tu primera defensa.'
        },
        {
          t: 'fact',
          x: 'En Chile, los atropellos representan aproximadamente el 15% de los siniestros de tránsito.',
          stat: '28%',
          note: 'de las personas fallecidas en el tránsito son peatones atropellados'
        },
        {
          t: 'list',
          x: [
            'Si conduces por la pista izquierda y en la derecha hay un vehículo detenido antes de un paso de cebra, disminuye la velocidad: puede haber peatones que ya comenzaron a cruzar.',
            'En los pasos peatonales y cruces reglamentarios, la prioridad es de quien cruza: cede el paso a las y los peatones que estén cruzando.',
            'Al pasar cerca de un bus detenido en una parada, reduce la velocidad: un peatón puede aparecer de improviso delante o detrás del bus, o corriendo para alcanzarlo.',
            'Peatones pueden salir repentinamente de detrás o delante de vehículos estacionados, y probablemente no te han visto.',
            'Muchas personas escuchan música con audífonos o caminan pendientes del celular: quedan aisladas del tránsito y pueden bajar a la calzada sin mayor cuidado.'
          ]
        },
        {
          t: 'tip',
          x: 'Ante una persona ebria en la vía, reduce la velocidad: es mejor darle la preferencia que provocar un siniestro.'
        }
      ]
    },
    {
      title: 'Personas mayores: dales tiempo',
      blocks: [
        {
          t: 'p',
          x: 'Muéstrate especialmente respetuoso con las personas mayores: sus tiempos de movilidad pueden ser reducidos y enfrentan dificultades que conviene conocer. Ten presente también que quienes conducen a edad avanzada suelen tener gran experiencia y prudencia al volante, pero la edad produce alteraciones psicofisiológicas que pueden afectar su capacidad de conducción, como procesar más lento la información de la vía.'
        },
        {
          t: 'list',
          x: [
            'El exceso de ruido del ambiente puede dificultar su audición.',
            'Les cuesta apreciar la velocidad a la que se acercan los vehículos.',
            'Tienen menor movilidad y reacciones más lentas.',
            'A veces no distinguen bien los colores del semáforo.',
            'Pueden desorientarse en calles que no conocen bien.',
            'Las calles anchas y mal iluminadas les resultan difíciles de cruzar.'
          ]
        },
        {
          t: 'fact',
          x: 'Una persona mayor puede necesitar 4 segundos más que una persona joven para cruzar una calle de 16 metros de ancho.',
          stat: '+4 s',
          note: 'extra que puede requerir una persona mayor para cruzar una calle de 16 metros'
        },
        {
          t: 'tip',
          x: 'Al cruzar, una persona mayor podría devolverse antes de alcanzar la vereda o detenerse en plena calzada: dale tiempo suficiente y nunca la presiones a actuar.'
        }
      ]
    },
    {
      title: 'Discapacidad visible e invisible',
      blocks: [
        {
          t: 'p',
          x: 'Ten presente que las personas pueden sufrir algún impedimento, visible o invisible: un peatón puede tener lesiones en la visión, en el oído o dificultades para desplazarse. Quienes sufren de algún impedimento no tienen la obligación de mostrarlo, y en general las vías no están adaptadas para este tipo de usuarios. Dales tiempo para cruzar.'
        },
        {
          t: 'lead',
          x: 'Una discapacidad puede ser invisible, y nadie tiene la obligación de mostrarla: ante la duda, siempre cede.'
        },
        {
          t: 'tip',
          x: 'No asumas que las personas pueden escuchar tu vehículo: pueden tener dificultades auditivas. Reduce siempre la velocidad cuando sospeches que un peatón pueda tener problemas de algún tipo.'
        }
      ]
    },
    {
      title: 'Niñas y niños cerca de la calzada',
      blocks: [
        {
          t: 'p',
          x: 'Muchos siniestros ocurren cuando niñas y niños cruzan repentinamente la calle corriendo. No suelen ser conscientes de las condiciones y riesgos del tránsito, así que es tu responsabilidad conocer sus comportamientos y prevenir situaciones peligrosas.'
        },
        {
          t: 'lead',
          x: 'Es tu responsabilidad que no ocurra un siniestro: las niñas y niños no pueden cuidarse solos en el tránsito.'
        },
        {
          t: 'list',
          x: [
            'Tienen una estatura pequeña: con facilidad no los ves cuando juegan detrás de un vehículo estacionado.',
            'Su vista no se desarrolla por completo hasta los 15 años: su campo visual es limitado y ven solo una cosa a la vez.',
            'Actúan impulsivamente: hacen lo que necesitan sin pensar en las consecuencias.',
            'Todo es juego para ellos: no consideran que el tránsito puede ser peligroso.',
            'Tienen dificultad para juzgar la distancia y la velocidad de los autos.',
            'Recién entre los 9 y 12 años comienzan a actuar con seguridad en el tránsito.'
          ]
        },
        {
          t: 'tip',
          x: 'Mantente preparado para detenerte en áreas residenciales, cerca de establecimientos educacionales (sobre todo en horarios de entrada y salida), al pasar a un transporte escolar detenido y cerca de carros que vendan golosinas o helados: los niños se interesan más en ellos que en el tránsito.'
        }
      ]
    },
    {
      title: 'Motociclistas y triciclos de carga',
      blocks: [
        {
          t: 'p',
          x: 'Las motocicletas son cada vez más frecuentes por su movilidad y tamaño reducido, pero la falta de carrocería hace que los siniestros en este tipo de vehículo resulten fácilmente fatales: la probabilidad de muerte es mucho más alta que en un vehículo cerrado y de mayor tamaño.'
        },
        {
          t: 'lead',
          x: 'Son pequeñas y difíciles de ver: la falta de carrocería hace que un siniestro en moto resulte fácilmente fatal.'
        },
        {
          t: 'tip',
          x: 'Ten especial cuidado al acercarte a los cruces, donde son frecuentes las colisiones con motociclistas: por las altas velocidades a las que suelen circular, es difícil percibirlos a tiempo. Considera también los triciclos motorizados de carga, que circulan a velocidad reducida y, en general, no tienen carrocería que proteja a quien los conduce.'
        }
      ]
    },
    {
      title: 'Personas ciclistas: 1,5 metros de respeto',
      blocks: [
        {
          t: 'p',
          x: 'Es persona ciclista toda aquella que usa un ciclo para transportarse: bicicleta, scooter o patines, entre otros. Todos son vehículos y deben transitar bajo la normativa de tránsito. Tu auto tiene la infraestructura para absorber el impacto de un siniestro; el cuerpo de quien pedalea no. Por eso su elemento de seguridad principal es el casco.'
        },
        {
          t: 'fact',
          x: 'El casco reduce hasta tres veces la probabilidad de sufrir lesiones en la cabeza, las de mayor importancia en caso de atropello.',
          stat: '3x',
          note: 'menos probabilidad de lesión en la cabeza para una persona ciclista que usa casco'
        },
        {
          t: 'list',
          x: [
            'Al pasar cerca de una persona ciclista debes dejar un espacio lateral de al menos 1,5 metros: puede desviarse o tambalear, sobre todo con viento fuerte o en subidas.',
            'No la adelantes antes o en un cruce, y menos si vas a virar a la derecha: espera que haya pasado la intersección. Recuerda que al virar pierdes tu preferencia.',
            'Los ciclos no tienen espejos retrovisores y tu vehículo tiene puntos ciegos donde puedes no notar su presencia.',
            'Una persona ciclista también puede usar un cruce peatonal para cruzar una intersección.',
            'De noche o con poca visibilidad, redobla la atención: no siempre circulan con luces.',
            'No puedes circular, detenerte ni estacionar en las ciclovías; si bajas del auto cerca de una, mira si viene un ciclista antes de abrir la puerta.'
          ]
        },
        {
          t: 'tip',
          x: 'Aprende las señales del ciclista: brazo izquierdo horizontal es viraje a la izquierda; brazo izquierdo en ángulo recto hacia arriba (o derecho extendido) es viraje a la derecha; y brazo izquierdo extendido hacia abajo es disminución de velocidad o detención.'
        }
      ]
    },
    {
      title: 'Niñas y niños en el automóvil: el SRI',
      blocks: [
        {
          t: 'p',
          x: 'En Chile, durante la última década fallecieron 497 niñas, niños y adolescentes menores de 12 años en siniestros de tránsito: el 45% murió como pasajero de un vehículo y 36.221 resultaron con lesiones. Por eso el traslado en Sistema de Retención Infantil (SRI) es obligatorio desde 2006, con exigencias mayores desde 2016 y 2017.'
        },
        {
          t: 'fact',
          x: 'El incumplimiento de las normas de traslado de niñas y niños se sanciona como falta gravísima.',
          stat: '1,5 a 3 UTM',
          note: 'de multa y suspensión de la licencia de conducir de 5 a 45 días'
        },
        {
          t: 'list',
          x: [
            'Desde marzo de 2016 está prohibido trasladar a menores de 12 años en los asientos delanteros: deben ir en el asiento trasero, excepto en vehículos de cabina simple.',
            'Desde marzo de 2017, niñas y niños de hasta 8 años inclusive (hasta un día antes de cumplir 9), o de estatura menor o igual a 135 cm y 33 kg de peso, deben viajar en un SRI.',
            'La norma rige para vehículos particulares: se exceptúan el transporte público, el transporte escolar y vehículos de similares características.',
            'El SRI se usa desde el primer viaje, desde el nacimiento, y debe ajustarse al peso, talla y nivel de desarrollo.',
            'Activa los seguros de niños en las puertas para que no puedan abrirse desde el interior del vehículo.'
          ]
        },
        {
          t: 'tip',
          x: 'Instala la silla a contramarcha (mirando hacia atrás) el mayor tiempo posible, hasta los límites de peso y altura indicados por el fabricante y como mínimo hasta los 2 años. Un SRI mal instalado no protege y genera una falsa sensación de seguridad.'
        }
      ]
    }
  ],
  questions: [
    {
      q: '¿Cuál es el espacio lateral mínimo que debes dejar al pasar con tu vehículo cerca de una persona ciclista?',
      options: ['0,5 metros', '1 metro', '1,5 metros', '2 metros'],
      correct: 2,
      why: 'En la vida real: una persona ciclista puede desviarse o tambalear, sobre todo con viento o en una subida; si le dejas menos de 1,5 metros, cualquier movimiento suyo termina en roce o atropello. Los otros valores suenan razonables, pero son insuficientes.'
    },
    {
      q: '¿A qué edad se desarrolla por completo la vista de las personas?',
      options: ['A los 9 años', 'A los 12 años', 'A los 15 años', 'A los 18 años'],
      correct: 2,
      why: 'En la vida real: hasta los 15 años el campo visual de una niña o niño es limitado y ve solo una cosa a la vez; por eso puede cruzar corriendo sin siquiera haberte visto. Los 9 y 12 años confunden, porque a esa edad recién comienzan a moverse con seguridad en el tránsito.'
    },
    {
      q: 'Desde marzo de 2016, ¿dónde está prohibido trasladar a menores de 12 años en un vehículo?',
      options: ['En los asientos delanteros', 'En el asiento trasero central', 'En el asiento trasero junto a una puerta', 'En vehículos de cabina simple'],
      correct: 0,
      why: 'En la vida real: los asientos delanteros exponen a los niños al airbag y al impacto frontal; deben ir atrás, salvo que el vehículo sea de cabina simple, la única excepción que contempla la norma.'
    },
    {
      q: '¿Qué sanción arriesga quien transporta a niñas y niños sin cumplir las normas de retención infantil?',
      options: ['Amonestación escrita', 'Multa de 0,5 a 1 UTM', 'Multa de 1,5 a 3 UTM y suspensión de la licencia de 5 a 45 días', 'Solo la retención del vehículo'],
      correct: 2,
      why: 'En la vida real: se trata de una falta gravísima; la multa de 1,5 a 3 UTM y la suspensión de la licencia de 5 a 45 días duelen, pero existen porque un niño mal asegurado es una víctima probable en cualquier frenada.'
    },
    {
      q: 'En Chile, ¿qué porcentaje de los siniestros de tránsito corresponde aproximadamente a atropellos?',
      options: ['5%', '15%', '28%', '50%'],
      correct: 1,
      why: 'En la vida real: los atropellos son cerca del 15% de los siniestros, pero concentran el 28% de los fallecidos; confundir ambas cifras te hace subestimar lo letal que resulta un atropello.'
    },
    {
      q: '¿Por qué debes disminuir la velocidad al pasar cerca de un bus detenido en una parada?',
      options: ['Porque el bus puede reiniciar la marcha sin señalizar', 'Porque un peatón puede aparecer sorpresivamente delante o detrás del bus', 'Porque toda parada está en una zona de 30 km/h', 'Porque los pasajeros del bus podrían reclamar'],
      correct: 1,
      why: 'En la vida real: la gente baja del bus y cruza de inmediato, incluso corriendo para subir o pasando detrás del bus, donde no la ves hasta que es tarde; bajar la velocidad te da el margen para frenar.'
    },
    {
      q: '¿Qué debes tener presente sobre las personas con discapacidad en la vía?',
      options: ['Que siempre usan bastón o silla de ruedas', 'Que el impedimento puede ser invisible y no tienen la obligación de mostrarlo', 'Que deben ceder siempre el paso a los vehículos', 'Que te escucharon si tocaste la bocina'],
      correct: 1,
      why: 'En la vida real: un peatón puede tener lesiones a la vista, al oído o dificultad para desplazarse sin que lo notes; asumir que te vio o te escuchó puede terminar en atropello.'
    },
    {
      q: '¿Cómo debe instalarse el SRI de una niña o niño pequeño?',
      options: ['Mirando hacia adelante desde el primer viaje', 'A contramarcha, como mínimo hasta los 2 años', 'Solo si el vehículo tiene anclaje ISOFIX', 'En el asiento delantero para vigilarlo mejor'],
      correct: 1,
      why: 'En la vida real: viajar a contramarcha reparte la fuerza del impacto en la espalda y la cabeza del niño; por eso se recomienda el mayor tiempo posible y, como mínimo, hasta los 2 años, aunque la silla quepa mirando hacia adelante.'
    }
  ]
};
