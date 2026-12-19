// src/data/chapters/cap9.js
// Capítulo 9 — Informaciones importantes (CONASET 2026, págs. 136-148)

export const cap9 = {
  id: 'cap9',
  number: 9,
  title: 'Informaciones importantes',
  tagline: 'Qué hacer en un siniestro, cómo se ayuda sin empeorar a nadie, qué papeles te exigen y cuándo te quitan la licencia.',
  icon: 'health_and_safety',
  image: 'assets/chapters/cap9.webp',
  minutes: 14,
  sections: [
    {
      title: 'Qué hacer en un siniestro',
      blocks: [
        {
          t: 'p',
          x: 'La ley es clara: toda persona, con culpa o sin ella, que participe en un siniestro con personas lesionadas o fallecidas debe detener su marcha, prestar la ayuda que sea posible y dar cuenta a la autoridad policial más cercana. No hacerlo se sanciona con multas, suspensión de licencia, inhabilidad perpetua y penas de cárcel efectiva.'
        },
        {
          t: 'fact',
          x: 'de cárcel efectiva, al menos, arriesga quien se da a la fuga y no avisa a la autoridad, además de la inhabilidad de por vida para conducir.',
          stat: '1 año+',
          note: 'Darse a la fuga no es un descuido: es un delito, y la pena crece con la gravedad de las lesiones.'
        },
        {
          t: 'list',
          x: [
            'Detén tu marcha y enciende las luces de advertencia de peligro; usa dispositivos reflectantes para avisar del riesgo',
            'Apaga el motor de tu vehículo y fíjate si los involucrados son eléctricos o híbridos: llevan calcomanía distintiva',
            'No manipules un vehículo eléctrico sin capacitación y nunca toques la línea de alto voltaje, identificada con material aislante naranjo',
            'No fumes ni permitas que otros fumen cerca de los vehículos',
            'Mantén la calma y llama a SAMU 131, Bomberos 132 y Carabineros 133: indica el lugar exacto, cuántos vehículos y cuántas víctimas hay'
          ]
        },
        {
          t: 'tip',
          x: 'El pánico es contagioso y entorpece el auxilio. Habla calmado, reparte tareas y sigue las instrucciones de quien atienda la emergencia.'
        }
      ]
    },
    {
      title: 'Primeros auxilios: la sigla XABCDE',
      blocks: [
        {
          t: 'lead',
          x: 'No mover a la persona lesionada es la primera regla, salvo que quedarse donde está sea más peligroso que moverla.'
        },
        {
          t: 'p',
          x: 'Si no hay incendio, explosión ni riesgo de atropello, espera al equipo de salud para mover a la víctima. Si la persona está en shock, contener hemorragias y dar abrigo puede salvarle la vida. No la dejes sola salvo para pedir ayuda y, por ningún motivo, le des comida o bebida.'
        },
        {
          t: 'list',
          x: [
            'X — Hemorragias graves: presión directa y firme con un paño limpio; si no cede en brazos o piernas, torniquete en la parte más alta de la extremidad',
            'A — Vía aérea: si no responde, la lengua puede obstruir el paso del aire; usa la maniobra frente-mentón para despejarla',
            'B — Ventilación: observa si el pecho se eleva al respirar; si no respira y tienes entrenamiento, ventila boca a boca cada 6 segundos',
            'C — Circulación: revisa si la piel está pálida, sudorosa y fría, y contiene las hemorragias menores',
            'D — Déficit de conciencia: evalúa si está alerta, responde a la voz, responde al dolor o está inconsciente',
            'E — Exposición: busca lesiones ocultas por la ropa; sin entrenamiento, no la quites y consigue mantas para abrigar'
          ]
        },
        {
          t: 'tip',
          x: 'Si la víctima es motociclista o ciclista con casco, nunca se lo quites: podrías provocarle una lesión en la columna cervical.'
        }
      ]
    },
    {
      title: 'Cargas peligrosas en el siniestro',
      blocks: [
        {
          t: 'p',
          x: 'Por las carreteras circulan camiones con cargas explosivas, inflamables o corrosivas, identificadas con rótulos especiales. Si un vehículo así está involucrado en un siniestro, la prioridad es la distancia: mantente lejos y en una posición donde el viento no sople desde el vehículo hacia ti.'
        },
        {
          t: 'list',
          x: [
            'No enciendas llamas ni fumes, ni dejes que otras personas lo hagan',
            'Ayuda a advertir el peligro a quienes se acercan',
            'Anota el material peligroso que indica el rótulo antes de llamar a emergencias',
            'Espera las indicaciones de Bomberos y Carabineros antes de acercarte'
          ]
        },
        {
          t: 'p',
          x: 'Los vehículos eléctricos e híbridos suman un riesgo propio: su sistema de alto voltaje va identificado con material aislante naranjo. Si el vehículo está involucrado en un siniestro, no lo manipules sin capacitación y no toques esa línea.'
        }
      ]
    },
    {
      title: 'Los papeles que el vehículo debe tener',
      blocks: [
        {
          t: 'p',
          x: 'Un vehículo motorizado no puede circular sin su placa patente única, el permiso de circulación de la municipalidad y el certificado del Seguro Obligatorio de Accidentes Personales. Si falta alguno, Carabineros o inspectores municipales pueden retirarlo de circulación y dejarlo a disposición del Juzgado de Policía Local.'
        },
        {
          t: 'list',
          x: [
            'Placa patente única: la otorga el Registro Civil, que mantiene el Registro Nacional de Vehículos Motorizados; desde febrero de 2023, la Ley Patente Cero Días obliga a entregar los autos nuevos con sus placas instaladas',
            'Permiso de circulación: impuesto anual municipal; para obtenerlo el vehículo debe tener revisión técnica vigente y SOAP',
            'SOAP: cubre muerte y lesiones corporales de quien conduce, de los pasajeros y de terceros, sin importar quién sea culpable; se renueva cada año',
            'Revisión técnica: dirección, frenos, luces, neumáticos y combustión interna, según el calendario del último dígito de la patente',
            'Certificado de homologación: para vehículos nuevos, acredita que cumplen las normas de emisiones y seguridad'
          ]
        },
        {
          t: 'tip',
          x: 'Llevar siempre la licencia de conducir es obligación. Si te la retuvieron, puedes exhibir el permiso provisional del tribunal o la boleta de citación al juzgado.'
        }
      ]
    },
    {
      title: 'Suspensión de la licencia e infracciones',
      blocks: [
        {
          t: 'p',
          x: 'Además de las multas, la licencia se suspende por conducir bajo la influencia del alcohol (3 meses), en estado de ebriedad o bajo estupefacientes (2 años), y entre 5 y 45 días por exceder más de 20 km/h el límite, no detenerse ante una luz roja o un PARE, llevar menores de 12 años adelante, no usar sistema de retención infantil o manipular el celular. Exceder más de 60 km/h son 6 meses.'
        },
        {
          t: 'list',
          x: [
            'Los plazos aumentan con la reincidencia o si hay personas lesionadas o fallecidas, y pueden llegar a la inhabilidad de por vida',
            'Dos infracciones gravísimas o graves en doce meses también suspenden la licencia',
            'Son gravísimas, entre otras: no respetar la luz roja o el PARE, conducir sin licencia, sin patente, con patente oculta o con el celular en la mano',
            'Son graves: exceder de 11 a 20 km/h, adelantar en puente, túnel, cruce ferroviario o a menos de 200 metros, no usar cinturón, conducir contra el sentido del tránsito'
          ]
        },
        {
          t: 'fact',
          x: 'de antigüedad mínima debe tener la licencia de quien acompaña a una persona conductora de 17 años, que además debe estar en condiciones de sustituirla.',
          stat: '5 años',
          note: 'Quien tiene 17 años puede obtener la Clase B con autorización de sus padres o apoderados y curso aprobado en escuela de conductores; hasta cumplir 18 conduce siempre acompañado.'
        }
      ]
    },
    {
      title: 'Ley No Chat',
      blocks: [
        {
          t: 'p',
          x: 'La ley prohíbe conducir manipulando un teléfono o cualquier artefacto electrónico que no venga incorporado de fábrica en el vehículo. Manipular es operar con una o ambas manos, incluso detenido en un rojo, en un taco o ante un PARE.'
        },
        {
          t: 'list',
          x: [
            'Solo se autoriza el uso a través de un equipo de manos libres, que permite mantener ambas manos en el volante',
            'No son manos libres los sistemas que sujetan el aparato a la altura del oído, al hombro, contra la cabeza o sobre las piernas',
            'La ruta del GPS se programa antes de partir, con el vehículo estacionado; durante el viaje se escucha el audio',
            'Si debes contestar una llamada y no tienes manos libres, detente en un lugar seguro'
          ]
        },
        {
          t: 'lead',
          x: 'Un segundo mirando la pantalla a 90 km/h son 25 metros recorridos a ciegas.'
        }
      ]
    },
    {
      title: 'Frenadas fuertes y falla total de frenos',
      blocks: [
        {
          t: 'p',
          x: 'La técnica cambia según el vehículo tenga ABS o no. Con ABS se pisa enérgicamente el pedal y se mantiene la presión: el sistema libera las ruedas que se bloquean y el temblor del pedal es normal. Sin ABS se pisa con fuerza y se reduce la presión de forma progresiva al bajar la velocidad; si las ruedas se bloquean, se alivia el pedal hasta que dejen de patinar.'
        },
        {
          t: 'p',
          x: 'En ambos casos conviene pisar el embrague antes de detenerse por completo, para que el motor no se pare con las revoluciones muy bajas. Y lo mejor siempre será no necesitar la frenada fuerte: distancia de seguridad y actitud preventiva.'
        },
        {
          t: 'list',
          x: [
            'Si el pedal se va al fondo sin resistencia, actúa de forma progresiva: si la primera maniobra no funciona, pasa a la siguiente',
            'Bombea el pedal: si hay aire en el sistema, puede recuperar presión',
            'Suelta el acelerador y baja cambios de forma secuencial para frenar con el motor',
            'Usa el freno de mano con suavidad, sin bloquear las ruedas',
            'Busca una pista de emergencia; como último recurso, roza contra el cerro, arbustos, la cuneta o una defensa caminera',
            'No apagues el motor: perderías la dirección asistida y el control'
          ]
        },
        {
          t: 'tip',
          x: 'Si sospechas sobrecalentamiento de los frenos en una bajada larga, suelta el pedal para que el sistema se ventile y frena con el motor.'
        }
      ]
    },
    {
      title: 'El vehículo y el medio ambiente',
      blocks: [
        {
          t: 'p',
          x: 'Los vehículos motorizados emiten contaminantes que dañan la salud y el ambiente: el monóxido de carbono afecta el corazón y los vasos; los óxidos nítricos irritan las mucosas y acidifican; el plomo lesiona el sistema nervioso central. La forma de conducir influye en cuánto se emite: las velocidades altas y las aceleraciones enérgicas aumentan las emisiones, y el ralentí las produce sin avanzar.'
        },
        {
          t: 'list',
          x: [
            'Humo negro: falla de combustión, filtro de aire sucio o inyección excesiva',
            'Humo azul: consumo anormal de aceite de motor, que empeora con el tiempo',
            'Humo blanco con el motor caliente: fuga de líquido refrigerante hacia el interior del motor',
            'En un vehículo eléctrico, revisa la autonomía antes de partir y lleva siempre el cable de viaje',
            'Al cargar, deja el cable protegido para que ningún vehículo lo pise'
          ]
        },
        {
          t: 'lead',
          x: 'Acelerar suave, dejar rodar, no frenar sin necesidad y evitar el ralentí son la misma receta para cuidar el aire y el bolsillo.'
        }
      ]
    },
    {
      title: 'Conducción de un vehículo eléctrico',
      blocks: [
        {
          t: 'p',
          x: 'Si conduces un vehículo eléctrico o híbrido, asegúrate de que lleve la etiqueta "Vehículo Eléctrico" o "Vehículo Híbrido" según corresponda, junto con el ícono que lo identifica.'
        },
        {
          t: 'list',
          x: [
            'Antes de cada viaje, verifica la energía disponible en la batería o la autonomía, y haz un plan de carga durante el trayecto.',
            'Porta siempre el cable de viaje, excepto en híbridos sin recarga exterior.',
            'Al cargar, dispón el cargador de modo que el cable no quede expuesto a que un vehículo lo pise y lo deteriore.',
            'Si necesitas grúa o remolque, sigue el procedimiento de tu modelo: revísalo en www.sec.cl/electromovilidad, sección "Diagrama Sistema de Alto Voltaje del Vehículo Eléctrico".'
          ]
        },
        {
          t: 'tip',
          x: 'La conducción suave es aún más rentable en un eléctrico: acelerar despacio, dejar rodar el vehículo y frenar lo justo estiran la autonomía de la batería.'
        }
      ]
    }
  ],
  questions: [
    {
      q: 'Si participas en un siniestro con personas lesionadas, la ley te obliga a...',
      options: ['Detenerte, prestar la ayuda posible y dar cuenta a la autoridad', 'Detenerte solo si tú tuviste la culpa', 'Seguir si no fuiste responsable del choque', 'Llamar a tu seguro y esperar instrucciones'],
      correct: 0,
      why: 'En la vida real: la obligación vale con culpa o sin ella. Irte del lugar es un delito que puede costar la licencia de por vida y cárcel efectiva, además de dejar a alguien sin la ayuda que necesitaba en esos minutos.'
    },
    {
      q: '¿A qué número llamas para pedir una ambulancia?',
      options: ['131 SAMU', '132 Bomberos', '133 Carabineros', '134 Investigaciones'],
      correct: 0,
      why: 'En la vida real: 131 es SAMU, 132 Bomberos y 133 Carabineros. En un siniestro con lesionados, la ambulancia es la primera llamada; el resto se coordina después de asegurar el lugar.'
    },
    {
      q: 'Una víctima en el suelo, sin riesgo de incendio. ¿Qué haces?',
      options: ['No la muevo y espero al equipo de salud, salvo peligro inminente', 'La siento y la llevo a la vereda', 'Le doy agua para que se recupere', 'Le quito el casco si es motociclista'],
      correct: 0,
      why: 'En la vida real: mover a alguien con una lesión de columna puede dejarlo paralítico para siempre. Salvo incendio, explosión o riesgo de atropello, se espera al equipo de salud; y el casco no se retira nunca.'
    },
    {
      q: 'En la sigla XABCDE, la X corresponde a...',
      options: ['Controlar hemorragias graves', 'Abrir la vía aérea', 'Evaluar la conciencia', 'Abrigar a la víctima'],
      correct: 0,
      why: 'En la vida real: una hemorragia masiva mata antes que cualquier otra lesión. Por eso lo primero es presionar la herida con un paño limpio y, si no cede en brazos o piernas, poner un torniquete.'
    },
    {
      q: '¿Qué documento cubre muerte y lesiones corporales de las personas en un siniestro, sin importar quién sea culpable?',
      options: ['El SOAP', 'El permiso de circulación', 'La revisión técnica', 'El certificado de homologación'],
      correct: 0,
      why: 'En la vida real: el Seguro Obligatorio de Accidentes Personales existe justamente para que la atención no dependa de quién tuvo la culpa. Se renueva cada año y se acredita al pagar el permiso de circulación.'
    },
    {
      q: '¿Qué está prohibido por la Ley No Chat?',
      options: ['Manipular el celular con la mano, incluso detenido en un semáforo en rojo', 'Escuchar indicaciones de GPS por audio', 'Usar un sistema de manos libres instalado', 'Hablar con los pasajeros'],
      correct: 0,
      why: 'En la vida real: la ley no distingue entre avanzar y estar detenido en un rojo: manipular el teléfono es la infracción. El GPS se programa estacionado y las indicaciones se escuchan.'
    },
    {
      q: 'Con frenos ABS, ante una frenada fuerte debes...',
      options: ['Pisar enérgicamente y mantener la presión, sin soltar por el temblor del pedal', 'Bombear el pedal varias veces', 'Pisar suave y soltar al primer temblor', 'Usar solo el freno de mano'],
      correct: 0,
      why: 'En la vida real: el temblor del pedal es el ABS liberando las ruedas, no una falla. Si sueltas por miedo, el auto sigue de largo; mantener la presión es lo que te permite frenar y seguir dirigiendo.'
    },
    {
      q: 'Si los frenos fallan por completo, ¿qué NO debes hacer?',
      options: ['Apagar el motor', 'Bombear el pedal', 'Bajar los cambios', 'Buscar una pista de emergencia'],
      correct: 0,
      why: 'En la vida real: apagar el motor puede desactivar la dirección asistida y quitarte el control justo cuando más lo necesitas. Primero se bombea el pedal, luego se frena con el motor y el freno de mano, y se busca una salida.'
    }
  ]
};
