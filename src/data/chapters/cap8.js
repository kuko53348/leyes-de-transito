// src/data/chapters/cap8.js
// Capítulo 8 — Conducción eficiente (CONASET 2026, págs. 127-134)

export const cap8 = {
  id: 'cap8',
  number: 8,
  title: 'Conducción eficiente',
  tagline: 'Las mismas técnicas que bajan el consumo de combustible son las que te mantienen seguro: suave, anticipado y con margen.',
  icon: 'eco',
  image: 'assets/chapters/cap8.webp',
  minutes: 8,
  sections: [
    {
      title: 'La misma conducción, menos combustible',
      blocks: [
        {
          t: 'p',
          x: 'La conducción eficiente es una actitud: la forma de conducir que obtiene el mayor rendimiento energético del vehículo. No se trata de manejar menos, sino de hacer lo mismo gastando menos, con un beneficio doble: un viaje más barato y un vehículo que se desgasta más lento.'
        },
        {
          t: 'fact',
          x: 'puede bajar el consumo de combustible aplicar técnicas de conducción eficiente, según estudios de la Agencia Chilena de Eficiencia Energética.',
          stat: '10 a 15%',
          note: 'La ganancia aparece en el costo del viaje y en el mantenimiento, y también en menos emisiones de dióxido de carbono, uno de los gases del efecto invernadero.'
        },
        {
          t: 'p',
          x: 'La forma de conducir pesa tanto como el vehículo: a velocidades altas las emisiones crecen, y a velocidades bajas lo que más contamina son los cambios bruscos. Las aceleraciones enérgicas y el motor en ralentí son gasto puro sin avance.'
        },
        {
          t: 'lead',
          x: 'La conducción eficiente empieza antes de encender el motor: en el mapa, en el equipaje y en la presión de los neumáticos.'
        }
      ]
    },
    {
      title: 'Antes de partir: planifica el viaje',
      blocks: [
        {
          t: 'p',
          x: 'Revisa el mapa antes de salir: puede existir una ruta más corta que la habitual. Elegir vías menos congestionadas y evitar las horas de mayor tráfico reduce el tiempo con el motor encendido y permite mantener una velocidad constante, que es lo que entrega mejor rendimiento.'
        },
        {
          t: 'list',
          x: [
            'Reúne varios trámites en un mismo viaje: dos recorridos con el motor frío gastan más que uno bien planificado',
            'Usa el GPS para programar la ruta con el vehículo estacionado y escucha las indicaciones por audio',
            'Sal con tiempo: la prisa se convierte en aceleraciones y frenadas que no ganan minutos y sí gastan combustible',
            'Planificar también baja el estrés y la fatiga del trayecto, que son factores de riesgo'
          ]
        },
        {
          t: 'tip',
          x: 'Nunca manipules el teléfono con el motor en marcha para revisar la ruta: esa es una infracción gravísima por la Ley No Chat. La ruta se programa estacionado.'
        }
      ]
    },
    {
      title: 'El peso y el aire cuestan combustible',
      blocks: [
        {
          t: 'p',
          x: 'Mover una carga grande exige más fuerza que mover una pequeña, y esa fuerza sale del combustible. Por eso cada kilo que llevas sin necesidad se paga en la bomba: cajas de herramientas, portaequipajes o bultos que podrían quedarse en casa.'
        },
        {
          t: 'fact',
          x: 'puede subir el consumo un portaequipajes o un bulto en el techo circulando por carretera, por la resistencia del aire al avance del vehículo.',
          stat: 'más de 20%',
          note: 'La aerodinámica importa sobre todo a alta velocidad: el techo libre es la modificación más barata que existe.'
        },
        {
          t: 'p',
          x: 'Los neumáticos con menos aire exigen más trabajo para mover el vehículo, como andar en bicicleta con una rueda desinflada. Revisa la presión al menos cada dos semanas y antes de cada viaje largo; el valor correcto está en el manual y, generalmente, en el marco de la puerta de quien conduce.'
        },
        {
          t: 'fact',
          x: 'puede aumentar el consumo de combustible circular con 5 PSI bajo el nivel óptimo de los neumáticos.',
          stat: '3%',
          note: 'Y además se desgastan más rápido y frenan peor: la presión correcta es seguridad y economía a la vez.'
        }
      ]
    },
    {
      title: 'El mantenimiento también ahorra',
      blocks: [
        {
          t: 'p',
          x: 'Un vehículo bien mantenido conduce seguro, dura más, está más disponible y rinde más. Los filtros son el ejemplo más claro: un filtro de aire sucio deja pasar menos aire, la mezcla se empobrece y parte del combustible no llega a aprovecharse.'
        },
        {
          t: 'fact',
          x: 'de rendimiento puede perder un filtro de aire sucio, porque sin aire suficiente el combustible no se quema por completo.',
          stat: '1,5%',
          note: 'Un filtro de combustible en mal estado suma otro 0,5%: la bomba trabaja más y puede no entregar el caudal que el motor pide.'
        },
        {
          t: 'p',
          x: 'La revisión técnica es el examen médico del vehículo: dirección, frenos, luces, neumáticos y combustión interna. Tenerla al día no es solo una obligación legal, es la forma de detectar a tiempo lo que está gastando combustible o comprometiendo la seguridad.'
        }
      ]
    },
    {
      title: 'Técnicas durante el trayecto',
      blocks: [
        {
          t: 'list',
          x: [
            'Enciende el motor sin pisar el acelerador: los vehículos modernos regulan solos la partida y la inyección',
            'Acelera de forma suave y progresiva: las aceleraciones a fondo son el mayor gasto evitable',
            'Usa marchas altas: a 70 km/h, prefiere la quinta antes que la cuarta, porque el motor trabaja a menos revoluciones',
            'Mantén una velocidad constante y moderada: por sobre los límites de carretera el rendimiento cae 10% o más',
            'Conserva una distancia prudente para no frenar y acelerar todo el tiempo',
            'Frena con anticipación: suelta el acelerador y ayuda con la caja de cambios antes de pisar el freno',
            'Si te detendrás más de un minuto, apaga el motor; los rojos del semáforo duran menos y no conviene apagarlo'
          ]
        },
        {
          t: 'fact',
          x: 'de detención bastan para que apagar el motor sea más económico que mantenerlo encendido en ralentí.',
          stat: '1 minuto',
          note: 'Un banderero, un siniestro o una fila detenida: si la espera pasa del minuto, se apaga.'
        },
        {
          t: 'tip',
          x: 'En un adelantamiento o una emergencia, la seguridad manda sobre el ahorro: se puede forzar el motor para salir de una situación de riesgo. Solo adelanta cuando tengas distancia suficiente para no exigirlo.'
        }
      ]
    },
    {
      title: 'Seguridad y eficiencia son lo mismo',
      blocks: [
        {
          t: 'p',
          x: 'No es casualidad que una conducción segura reduzca el consumo: atender las condiciones del entorno, frenar con anticipación, usar bien los cambios y mantener distancia son las mismas conductas que evitan siniestros y ahorran combustible.'
        },
        {
          t: 'list',
          x: [
            'Atención al entorno: reaccionar a tiempo evita frenadas de último minuto y exigencias innecesarias al motor',
            'Adelantamientos: solo con distancia suficiente, para no elevar las revoluciones ni ponerte en riesgo',
            'Estado de salud, estrés y cansancio: la conducción errática gasta más y es más peligrosa',
            'Convivencia: una persona agresiva al volante se arriesga más e ignora las técnicas que la protegen'
          ]
        },
        {
          t: 'lead',
          x: 'Conducir bien no es conducir rápido: es llegar con el vehículo entero, el estanque con más margen y nadie lastimado.'
        }
      ]
    }
  ],
  questions: [
    {
      q: '¿Cuánto puede reducir el consumo de combustible aplicar técnicas de conducción eficiente?',
      options: ['Entre 10% y 15%', 'Menos de 2%', 'Entre 30% y 40%', 'No se puede medir'],
      correct: 0,
      why: 'En la vida real: los estudios de la Agencia Chilena de Eficiencia Energética muestran un ahorro de 10% a 15% solo cambiando hábitos. En un año de uso normal eso es dinero real, y se logra sin comprar nada.'
    },
    {
      q: 'Antes de iniciar un viaje, ¿qué conviene hacer con la ruta?',
      options: ['Programarla en el GPS con el vehículo estacionado y salir con tiempo', 'Revisarla en el celular mientras conduces', 'Improvisar para no perder tiempo planificando', 'Elegir siempre la ruta más rápida, aunque esté congestionada'],
      correct: 0,
      why: 'En la vida real: la ruta se programa detenido, porque manipular el teléfono en marcha es una infracción gravísima de la Ley No Chat. Y salir con tiempo evita la prisa que se traduce en aceleraciones y frenadas.'
    },
    {
      q: '¿Qué efecto tiene llevar un portaequipajes o bultos en el techo en carretera?',
      options: ['Puede aumentar el consumo más de 20% por la resistencia del aire', 'No influye en el consumo', 'Reduce el consumo porque mejora la aerodinámica', 'Solo influye en ciudad'],
      correct: 0,
      why: 'En la vida real: a alta velocidad el aire empujando contra la carga del techo es trabajo extra que paga el combustible. Si no lo necesitas para el viaje, desmontarlo es la mejora de rendimiento más barata que existe.'
    },
    {
      q: 'Circular con 5 PSI menos de presión en los neumáticos puede aumentar el consumo en...',
      options: ['3%', '15%', 'No lo aumenta', 'Solo lo aumenta en invierno'],
      correct: 0,
      why: 'En la vida real: un neumático blando se deforma y exige más fuerza para rodar, igual que pedalear con una rueda desinflada. Revisar la presión cada dos semanas cuesta minutos y ahorra combustible, además de cuidar el agarre.'
    },
    {
      q: 'Para mantener un bajo consumo al conducir con caja manual, conviene...',
      options: ['Usar la marcha más alta posible sin exigir el motor', 'Circular siempre en segunda para tener reacción', 'Acelerar a fondo y luego soltar', 'Mantener el motor en ralentí en cada detención'],
      correct: 0,
      why: 'En la vida real: a 70 km/h la quinta hace trabajar el motor a menos revoluciones que la cuarta, y ambas te llevan a la misma parte. La marcha alta es la que menos combustible pide por kilómetro.'
    },
    {
      q: '¿Cuándo conviene apagar el motor durante una detención?',
      options: ['Cuando la detención superará un minuto', 'En cada luz roja del semáforo', 'Nunca: encender gasta más', 'Solo si la detención supera los 10 minutos'],
      correct: 0,
      why: 'En la vida real: el ralentí consume sin mover el auto. Los rojos duran menos de un minuto y apagar en cada uno desgasta el arranque sin ahorro; en un taco largo o ante un banderero, apagar sí paga.'
    },
    {
      q: '¿Qué relación existe entre conducción eficiente y seguridad?',
      options: ['Comparten las mismas conductas: anticipación, distancia y suavidad', 'Son objetivos opuestos: ahorrar exige arriesgar', 'La eficiencia importa más que la seguridad', 'No tienen relación'],
      correct: 0,
      why: 'En la vida real: quien mantiene distancia, frena temprano y no acelera a fondo evita siniestros y gasta menos. La prisa es la que rompe ambas cosas a la vez.'
    },
    {
      q: 'En un adelantamiento o una emergencia, ¿qué prima?',
      options: ['La seguridad, aunque se gaste más combustible', 'El ahorro, siempre', 'La velocidad del trámite que vas a hacer', 'El rendimiento del motor'],
      correct: 0,
      why: 'En la vida real: la conducción eficiente cede ante el riesgo. Si necesitas potencia para salir de una situación, se usa: el ahorro se recupera manejando suave el resto del viaje; un siniestro, no.'
    }
  ]
};
