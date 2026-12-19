// src/data/signals.js
// Señales de tránsito verticales (CONASET 2026, Anexo 1, págs. 150-160).
// 187 placas: el catálogo completo del libro. `shape` + `face`/`icon` describen la
// placa ilustrada en assets/signs/; `key` es la frase que convierte la señal en una
// decisión real, no en un dibujo.
export const signalFamilies = [
  {
    id: 'reglamentaria',
    name: 'Reglamentarias',
    tone: 'red',
    icon: 'gpp_maybe',
    summary: 'Ordenan: prioridad, prohibiciones, restricciones y obligaciones. Ignorarlas es una infracción.'
  },
  {
    id: 'advertencia',
    name: 'Advertencia',
    tone: 'yellow',
    icon: 'warning',
    summary: 'Avisan de un peligro más adelante. No obligan a nada, pero ignorarlas suele terminar en un siniestro.'
  },
  {
    id: 'informativa',
    name: 'Informativas',
    tone: 'blue',
    icon: 'info',
    summary: 'Guían y orientan: destinos, servicios, autopistas y atractivos turísticos. Te dicen dónde estás y qué encontrarás.'
  },
  {
    id: 'transitoria',
    name: 'Transitorias',
    tone: 'orange',
    icon: 'construction',
    summary: 'Se instalan por trabajos en la vía. El naranja significa que la condición es temporal.'
  }
];

export const signals = [
  // — Reglamentarias: prioridad y prohibiciones ————————————————————————
  {
    id: 'pare',
    family: 'reglamentaria',
    shape: 'octagon',
    face: 'PARE',
    name: 'PARE',
    meaning: 'Detención total obligatoria antes de la línea de detención, aunque no venga nadie.',
    key: 'No es "reducir": es detener el vehículo y mirar ambos lados antes de seguir.',
    level: 1
  },
  {
    id: 'ceda-el-paso',
    family: 'reglamentaria',
    shape: 'triangleDown',
    face: 'CEDA EL PASO',
    name: 'Ceda el paso',
    meaning: 'Debes ceder la preferencia a quienes circulan por la vía a la que ingresas.',
    key: 'Si no alcanzas a cruzar sin obligar a frenar a otro, esperas.',
    level: 1
  },
  {
    id: 'no-entrar',
    family: 'reglamentaria',
    shape: 'circle',
    face: 'NO ENTRAR',
    name: 'No entrar',
    meaning: 'Prohibido ingresar a esa vía por ese acceso.',
    key: 'Suele marcar el fin de una calle de un solo sentido o la entrada a una vía exclusiva.',
    level: 2
  },
  {
    id: 'no-virar-derecha',
    family: 'reglamentaria',
    shape: 'circle',
    icon: 'turn_right',
    slash: true,
    name: 'No virar a la derecha',
    meaning: 'Prohibido tomar la vía hacia la derecha en ese cruce.',
    key: 'Si necesitas ir hacia allá, sigue derecho y busca la vuelta permitida.',
    level: 1
  },
  {
    id: 'no-virar-izquierda',
    family: 'reglamentaria',
    shape: 'circle',
    icon: 'turn_left',
    slash: true,
    name: 'No virar a la izquierda',
    meaning: 'Prohibido tomar la vía hacia la izquierda en ese cruce.',
    key: 'Frecuente en avenidas con pista exclusiva de buses al centro.',
    level: 1
  },
  {
    id: 'no-virar-u',
    family: 'reglamentaria',
    shape: 'circle',
    icon: 'u_turn_left',
    slash: true,
    name: 'No virar en U',
    meaning: 'Prohibido invertir el sentido de la marcha en ese punto.',
    key: 'Antes de dar vuelta en U, verifica que no haya señal, línea continua ni pase peatonal.',
    level: 1
  },
  {
    id: 'no-adelantar',
    family: 'reglamentaria',
    shape: 'circle',
    icon: 'compare_arrows',
    slash: true,
    name: 'No adelantar',
    meaning: 'Prohibido sobrepasar a otro vehículo en ese tramo.',
    key: 'Aparece en curvas, cuestas y cruces donde no hay espacio para completar la maniobra.',
    level: 2
  },
  {
    id: 'prohibido-estacionar',
    family: 'reglamentaria',
    shape: 'circle',
    face: 'E',
    slash: true,
    name: 'Prohibido estacionar',
    meaning: 'No puedes dejar el vehículo detenido sin conductor en ese tramo.',
    key: 'Detenerse para dejar pasajeros puede estar permitido; estacionar, no.',
    level: 2
  },
  {
    id: 'prohibido-estacionar-detener',
    family: 'reglamentaria',
    shape: 'circle',
    face: 'E/',
    slash: true,
    name: 'Prohibido estacionar y detenerse',
    meaning: 'No puedes ni estacionar ni detener el vehículo, ni para dejar pasajeros.',
    key: 'Es la prohibición más estricta de las dos: en una pista de bus, por ejemplo.',
    level: 3
  },
  {
    id: 'velocidad-maxima',
    family: 'reglamentaria',
    shape: 'circle',
    face: '50',
    name: 'Velocidad máxima',
    meaning: 'El número indica la velocidad máxima permitida en km/h.',
    key: 'En zona urbana el límite general es 50; la señal puede bajarlo, nunca subirlo sobre la ley.',
    level: 1
  },
  {
    id: 'velocidad-minima',
    family: 'reglamentaria',
    shape: 'circleBlue',
    face: '40',
    name: 'Velocidad mínima',
    meaning: 'Debes circular al menos a esa velocidad, salvo por congestión o emergencia.',
    key: 'Circular demasiado lento en autopista también es un riesgo: obliga a otros a adelantar.',
    level: 2
  },
  {
    id: 'zona-30',
    family: 'reglamentaria',
    shape: 'rect',
    face: 'ZONA 30',
    name: 'Zona 30',
    meaning: 'Zona de tránsito calmado con velocidad máxima de 30 km/h.',
    key: 'A 30 km/h un peatón tiene 90% de posibilidades de sobrevivir; a 50, menos de la mitad.',
    level: 1
  },
  {
    id: 'no-peatones',
    family: 'reglamentaria',
    shape: 'circle',
    icon: 'directions_walk',
    slash: true,
    name: 'No peatones',
    meaning: 'Prohibido el tránsito de peatones por esa vía.',
    key: 'Típica en autopistas y túneles, donde no existe espacio seguro para caminar.',
    level: 2
  },
  {
    id: 'no-bicicletas',
    family: 'reglamentaria',
    shape: 'circle',
    icon: 'pedal_bike',
    slash: true,
    name: 'No bicicletas',
    meaning: 'Prohibida la circulación de bicicletas.',
    key: 'Si vas en bici, esa vía no es una opción: busca la ciclovía o la ruta alternativa.',
    level: 2
  },
  {
    id: 'no-motocicletas',
    family: 'reglamentaria',
    shape: 'circle',
    icon: 'two_wheeler',
    slash: true,
    name: 'No motocicletas',
    meaning: 'Prohibida la circulación de motocicletas.',
    key: 'Aparece en túneles y vías donde el viento o la ventilación hacen riesgosa la moto.',
    level: 2
  },
  {
    id: 'no-buses',
    family: 'reglamentaria',
    shape: 'circle',
    icon: 'directions_bus',
    slash: true,
    name: 'No buses',
    meaning: 'Prohibida la circulación de buses.',
    key: 'Protege calles residenciales del peso y tamaño de un bus.',
    level: 2
  },
  {
    id: 'no-carga',
    family: 'reglamentaria',
    shape: 'circle',
    icon: 'local_shipping',
    slash: true,
    name: 'No vehículos de carga',
    meaning: 'Prohibida la circulación de vehículos de carga.',
    key: 'El peso de un camión destruye pavimentos y complica cruces estrechos.',
    level: 2
  },
  {
    id: 'peso-maximo',
    family: 'reglamentaria',
    shape: 'circle',
    face: '10 t',
    name: 'Peso máximo permitido',
    meaning: 'Ningún vehículo puede superar ese peso total para circular.',
    key: 'Un puente o una calle pueden no resistir más: el límite protege la estructura.',
    level: 3
  },
  {
    id: 'altura-maxima',
    family: 'reglamentaria',
    shape: 'circle',
    face: '4,2 m',
    name: 'Altura máxima',
    meaning: 'El vehículo, con carga incluida, no puede superar esa altura.',
    key: 'Antes de un túnel o paso bajo: medir la carga evita un choque que puede ser fatal.',
    level: 2
  },
  {
    id: 'ancho-maximo',
    family: 'reglamentaria',
    shape: 'circle',
    face: '2,4 m',
    name: 'Ancho máximo',
    meaning: 'El vehículo no puede superar ese ancho.',
    key: 'Importa con carga sobresaliente o maquinaria: la pista puede no tener espacio.',
    level: 3
  },
  {
    id: 'direccion-obligada',
    family: 'reglamentaria',
    shape: 'circle',
    icon: 'arrow_forward',
    name: 'Dirección obligada',
    meaning: 'Solo puedes continuar en el sentido que indica la flecha.',
    key: 'No es una sugerencia: el giro que no muestra la flecha está prohibido.',
    level: 1
  },
  {
    id: 'paso-obligado-derecha',
    family: 'reglamentaria',
    shape: 'circleBlue',
    icon: 'turn_right',
    name: 'Paso obligado a la derecha',
    meaning: 'Debes rodear el obstáculo por la derecha.',
    key: 'En una rotonda u obstáculo, el lado permitido es el que indica la flecha.',
    level: 2
  },
  {
    id: 'cadenas',
    family: 'reglamentaria',
    shape: 'rect',
    face: 'USO OBLIGATORIO DE CADENAS',
    icon: 'ac_unit',
    name: 'Uso obligatorio de cadenas',
    meaning: 'Solo puedes seguir si instalas cadenas en las ruedas.',
    key: 'Sin cadenas, la nieve convierte la bajada en una pista sin frenos.',
    level: 2
  },
  {
    id: 'luces-encendidas',
    family: 'reglamentaria',
    shape: 'circle',
    icon: 'highlight',
    name: 'Luces encendidas',
    meaning: 'Debes circular con las luces encendidas en ese tramo.',
    key: 'Túneles y tramos de niebla: la luz no es para ver, es para que te vean.',
    level: 2
  },
  {
    id: 'solo-buses',
    family: 'reglamentaria',
    shape: 'rectBlue',
    face: 'SOLO TRANSPORTE PÚBLICO',
    icon: 'directions_bus',
    name: 'Solo transporte público',
    meaning: 'Pista o vía exclusiva para buses u otro transporte público.',
    key: 'Entrar a la pista de buses en auto es infracción y frena a decenas de personas.',
    level: 2
  },
  {
    id: 'no-bloquear-cruce',
    family: 'reglamentaria',
    shape: 'rect',
    face: 'NO BLOQUEAR CRUCE',
    name: 'No bloquear cruce',
    meaning: 'No ingreses al cruce si no tienes espacio para salir de él.',
    key: 'Quedar detenido sobre el cruce deja atrapada a la calle transversal, incluso a una ambulancia.',
    level: 2
  },

  // — Reglamentarias: catálogo completo del anexo (págs. 150-152) ———————
  {
    id: 'pare-ninos',
    family: 'reglamentaria',
    shape: 'rect',
    face: 'PARE',
    icon: 'directions_walk',
    name: 'Pare niños',
    meaning: 'Detención obligatoria que usa el personal de apoyo escolar para detener el tránsito y dejar cruzar a los niños.',
    key: 'Cuando un patrullero escolar la muestra, te detienes igual que ante un PARE: los niños están cruzando.',
    level: 1
  },
  {
    id: 'no-cambiar-pista',
    family: 'reglamentaria',
    shape: 'circle',
    icon: 'swap_horiz',
    slash: true,
    name: 'No cambiar de pista',
    meaning: 'Prohibido cambiar de pista en ese tramo.',
    key: 'Frecuente en túneles y puentes: el cambio de pista ahí se paga con un choque lateral.',
    level: 2
  },
  {
    id: 'preferencia-ciclistas-virar-derecha',
    family: 'reglamentaria',
    shape: 'rect',
    icon: 'pedal_bike',
    name: 'Preferencia ciclistas al virar a la derecha',
    meaning: 'Al virar a la derecha debes ceder el paso a los ciclistas que siguen derecho.',
    key: 'El ciclista va por tu derecha: espejo y punto ciego antes de doblar.',
    level: 2
  },
  {
    id: 'preferencia-ciclistas-virar-izquierda',
    family: 'reglamentaria',
    shape: 'rect',
    icon: 'pedal_bike',
    name: 'Preferencia ciclistas al virar a la izquierda',
    meaning: 'Al virar a la izquierda debes ceder el paso a los ciclistas.',
    key: 'La vuelta a la izquierda es el punto más ciego: mira dos veces por la bicicleta.',
    level: 2
  },
  {
    id: 'preferencia-ciclistas-cambiar-pista',
    family: 'reglamentaria',
    shape: 'rect',
    icon: 'pedal_bike',
    name: 'Preferencia ciclistas al cambiar de pista',
    meaning: 'Al cambiarte de pista debes ceder el paso a los ciclistas que ya circulan por ella.',
    key: 'Señaliza antes y revisa el espejo: la bicicleta se esconde fácil detrás del pilar.',
    level: 2
  },
  {
    id: 'no-vehiculos-motorizados',
    family: 'reglamentaria',
    shape: 'circle',
    icon: 'directions_car',
    slash: true,
    name: 'Prohibida circulación de vehículos motorizados',
    meaning: 'Ningún vehículo motorizado puede entrar a esa vía.',
    key: 'Queda reservada para peatones y ciclos: entrar en auto es una infracción grave.',
    level: 2
  },
  {
    id: 'no-carros-de-mano',
    family: 'reglamentaria',
    shape: 'circle',
    icon: 'trolley',
    slash: true,
    name: 'Prohibida circulación de carros de mano',
    meaning: 'Prohibida la circulación de carros de mano o carretillas.',
    key: 'Un carro de mano no alcanza la velocidad del tránsito: es un obstáculo.',
    level: 3
  },
  {
    id: 'no-maquinaria-agricola',
    family: 'reglamentaria',
    shape: 'circle',
    icon: 'agriculture',
    slash: true,
    name: 'Prohibida circulación de maquinaria agrícola',
    meaning: 'Tractores y maquinaria agrícola no pueden circular por esa vía.',
    key: 'La maquinaria va lenta y ancha: la vía no está preparada para ella.',
    level: 3
  },
  {
    id: 'no-traccion-animal',
    family: 'reglamentaria',
    shape: 'circle',
    icon: 'pets',
    slash: true,
    name: 'Prohibida circulación de vehículos de tracción animal',
    meaning: 'Prohibida la circulación de carretelas y vehículos de tracción animal.',
    key: 'El animal se asusta y la carretela no frena: no conviven con el tránsito rápido.',
    level: 3
  },
  {
    id: 'silencio',
    family: 'reglamentaria',
    shape: 'circle',
    icon: 'campaign',
    slash: true,
    name: 'Silencio',
    meaning: 'Prohibido tocar la bocina en ese tramo.',
    key: 'Zona de hospital o residencial: la bocina aquí es una agresión sonora.',
    level: 3
  },
  {
    id: 'no-estacionar-excepto-discapacitados',
    family: 'reglamentaria',
    shape: 'circle',
    face: 'E',
    icon: 'accessible',
    slash: true,
    name: 'Prohibido estacionar, excepto personas con discapacidad',
    meaning: 'Solo pueden estacionar los vehículos con credencial de discapacidad.',
    key: 'Ese espacio le sirve a una persona que no puede caminar lejos: dejarlo libre es una cuestión de dignidad.',
    level: 2
  },
  {
    id: 'largo-maximo',
    family: 'reglamentaria',
    shape: 'circle',
    face: '10 m',
    name: 'Largo máximo',
    meaning: 'El vehículo no puede superar ese largo.',
    key: 'Con camiones y buses, el largo decide si cabe en la curva sin invadir la otra pista.',
    level: 3
  },
  {
    id: 'peso-maximo-eje',
    family: 'reglamentaria',
    shape: 'circle',
    face: '2 t',
    name: 'Peso máximo por eje',
    meaning: 'Ningún eje del vehículo puede superar ese peso.',
    key: 'Protege puentes y pavimentos: se controla en balanzas de fiscalización.',
    level: 3
  },
  {
    id: 'fin-restriccion',
    family: 'reglamentaria',
    shape: 'rectWhite',
    face: 'FIN RESTRICCIÓN',
    icon: 'compare_arrows',
    name: 'Fin de restricción',
    meaning: 'Termina la prohibición o restricción mostrada dentro del círculo.',
    key: 'Mira qué símbolo tacha la placa: desde aquí, esa maniobra vuelve a estar permitida.',
    level: 2
  },
  {
    id: 'solo-televia',
    family: 'reglamentaria',
    shape: 'rect',
    face: 'SOLO TELEVÍA O SISTEMA COMPLEMENTARIO',
    icon: 'sensors',
    name: 'Solo televía o sistema complementario',
    meaning: 'Pista o acceso exclusivo para vehículos con televía u otro sistema de cobro electrónico.',
    key: 'Sin el dispositivo de cobro electrónico, no entres: la multa llega por la patente.',
    level: 2
  },
  {
    id: 'transito-un-sentido',
    family: 'reglamentaria',
    shape: 'squareBlack',
    icon: 'arrow_forward',
    name: 'Tránsito en un solo sentido',
    meaning: 'La vía tiene un único sentido de circulación, el que indica la flecha.',
    key: 'Nunca tomes una calle en contra de la flecha: es la infracción más peligrosa.',
    level: 1
  },
  {
    id: 'transito-ambos-sentidos',
    family: 'reglamentaria',
    shape: 'squareBlack',
    icon: 'swap_horiz',
    name: 'Tránsito en ambos sentidos',
    meaning: 'La vía tiene dos sentidos de circulación: vienen vehículos de frente.',
    key: 'Reubícate en tu pista: el carril contrario ya no es tuyo.',
    level: 1
  },
  {
    id: 'transito-peatonal',
    family: 'reglamentaria',
    shape: 'squareBlack',
    icon: 'directions_walk',
    name: 'Tránsito peatonal',
    meaning: 'Vía o tramo reservado exclusivamente a peatones.',
    key: 'El auto no tiene lugar aquí: es una vía peatonal.',
    level: 1
  },
  {
    id: 'transito-peatones',
    family: 'reglamentaria',
    shape: 'circle',
    icon: 'directions_walk',
    name: 'Tránsito de peatones',
    meaning: 'Vía o tramo reservado exclusivamente a peatones.',
    key: 'El auto no tiene lugar aquí: es una vía peatonal.',
    level: 2
  },
  {
    id: 'mantenga-su-derecha',
    family: 'reglamentaria',
    shape: 'circle',
    icon: 'south_east',
    name: 'Mantenga su derecha',
    meaning: 'Circula pegado al costado derecho de la calzada.',
    key: 'Deja la izquierda libre para quien adelanta.',
    level: 2
  },
  {
    id: 'mantenga-su-derecha-pesados',
    family: 'reglamentaria',
    shape: 'circle',
    icon: 'local_shipping',
    name: 'Vehículo pesado mantenga su derecha',
    meaning: 'Los camiones y buses deben circular por la pista derecha.',
    key: 'En subidas largas, el camión lento a la izquierda genera filas y choques por alcance.',
    level: 3
  },
  {
    id: 'preferencia-sentido-contrario',
    family: 'reglamentaria',
    shape: 'rect',
    face: 'PREFERENCIA AL SENTIDO CONTRARIO',
    icon: 'swap_vert',
    name: 'Preferencia al sentido contrario',
    meaning: 'Tú tienes prioridad: quien viene de frente debe esperar.',
    key: 'En un angostamiento, si te toca la flecha blanca, pasas primero.',
    level: 3
  },
  {
    id: 'circulacion-ambos-sentidos',
    family: 'reglamentaria',
    shape: 'circle',
    icon: 'swap_vert',
    name: 'Circulación en ambos sentidos',
    meaning: 'La vía deja de ser de un sentido: ahora vienen vehículos de frente.',
    key: 'Tras una calle de un solo sentido, reubícate: el carril contrario ya no es tuyo.',
    level: 1
  },
  {
    id: 'minirrotonda',
    family: 'reglamentaria',
    shape: 'circleBlue',
    icon: 'autorenew',
    name: 'Minirrotonda',
    meaning: 'Gira alrededor del punto central en el sentido que indica la flecha.',
    key: 'En la minirrotonda, el que ya está dentro tiene la prioridad.',
    level: 2
  },
  {
    id: 'paso-obligado-izquierda',
    family: 'reglamentaria',
    shape: 'circleBlue',
    icon: 'turn_left',
    name: 'Paso obligado a la izquierda',
    meaning: 'Debes rodear el obstáculo por la izquierda.',
    key: 'Complementa a la flecha: el otro lado no es una opción.',
    level: 2
  },
  {
    id: 'paso-vertice',
    family: 'reglamentaria',
    shape: 'circleBlue',
    icon: 'call_split',
    name: 'Paso por el vértice',
    meaning: 'El obstáculo se rodea por el vértice: puedes pasar por el lado que indique la flecha.',
    key: 'Decide el lado antes de llegar: cambiar a mitad del obstáculo es lo que provoca el roce.',
    level: 3
  },
  {
    id: 'control-aduana',
    family: 'reglamentaria',
    shape: 'rect',
    face: 'ADUANA',
    icon: 'policy',
    name: 'Control de aduana',
    meaning: 'Detención obligatoria en el control de aduana para revisión.',
    key: 'En frontera, detente aunque la barrera esté levantada: la revisión es obligatoria.',
    level: 3
  },
  {
    id: 'solo-motocicletas',
    family: 'reglamentaria',
    shape: 'circleBlue',
    icon: 'two_wheeler',
    name: 'Solo motocicletas',
    meaning: 'Vía o pista exclusiva para motocicletas.',
    key: 'El auto no puede entrar: respeta la pista para motos.',
    level: 3
  },
  {
    id: 'via-segregada-buses',
    family: 'reglamentaria',
    shape: 'rectBlue',
    face: 'SOLO BUSES',
    icon: 'directions_bus',
    name: 'Vía segregada buses',
    meaning: 'Pista o corredor exclusivo de buses, separado del resto del tránsito.',
    key: 'No ingreses ni para adelantar: el corredor es para el transporte público.',
    level: 2
  },
  {
    id: 'superficie-segregada-motorizados-ciclos',
    family: 'reglamentaria',
    shape: 'circleBlue',
    icon: 'directions_car',
    name: 'Superficie segregada motorizados-ciclos',
    meaning: 'La vía se divide en dos superficies: una para motorizados y otra para ciclos.',
    key: 'Mantente dentro de la superficie que corresponde a tu vehículo.',
    level: 2
  },
  {
    id: 'superficie-segregada-ciclos-motorizados',
    family: 'reglamentaria',
    shape: 'circleBlue',
    icon: 'pedal_bike',
    name: 'Superficie segregada ciclos-motorizados',
    meaning: 'La vía se divide en dos superficies: una para ciclos y otra para motorizados.',
    key: 'Cada vehículo por su franja: así conviven sin roces.',
    level: 2
  },
  {
    id: 'superficie-segregada-peatones-ciclos',
    family: 'reglamentaria',
    shape: 'circleBlue',
    icon: 'directions_walk',
    name: 'Superficie segregada peatones-ciclos',
    meaning: 'Una franja es para peatones y la otra para ciclos.',
    key: 'Cada quien por su franja: así conviven sin atropellos.',
    level: 2
  },
  {
    id: 'estacionamiento-reservado',
    family: 'reglamentaria',
    shape: 'rectGreen',
    face: 'E',
    name: 'Estacionamiento reservado',
    meaning: 'Espacio de estacionamiento reservado para un uso específico.',
    key: 'La placa indica para quién es: discapacidad, autoridades, residentes. No te lo tomes.',
    level: 2
  },
  {
    id: 'viraje-luz-roja',
    family: 'reglamentaria',
    shape: 'rectGreen',
    face: 'PERMITIDO VIRAR CON LUZ ROJA Y PRECAUCIÓN',
    icon: 'turn_right',
    name: 'Permitido virar a la derecha con luz roja',
    meaning: 'Excepcionalmente puedes virar a la derecha con luz roja, cediendo el paso.',
    key: 'Detente primero, cede a peatones y vehículos, y solo entonces vira.',
    level: 2
  },
  {
    id: 'viraje-luz-roja-izquierda',
    family: 'reglamentaria',
    shape: 'rectGreen',
    face: 'PERMITIDO VIRAR CON LUZ ROJA Y PRECAUCIÓN',
    icon: 'turn_left',
    name: 'Permitido virar a la izquierda con luz roja',
    meaning: 'Excepcionalmente puedes virar a la izquierda con luz roja, cediendo el paso.',
    key: 'Detente primero, cede a peatones y vehículos, y solo entonces vira.',
    level: 2
  },

  // — Advertencia de peligro ————————————————————————————————————————
  {
    id: 'curva-derecha',
    family: 'advertencia',
    shape: 'diamond',
    icon: 'turn_right',
    name: 'Curva a la derecha',
    meaning: 'Viene una curva hacia la derecha.',
    key: 'Reduce antes de entrar: frenar dentro de la curva es lo que hace salir de la calzada.',
    level: 1
  },
  {
    id: 'curva-izquierda',
    family: 'advertencia',
    shape: 'diamond',
    icon: 'turn_left',
    name: 'Curva a la izquierda',
    meaning: 'Viene una curva hacia la izquierda.',
    key: 'En una curva a la izquierda, la visibilidad del carril contrario es menor: no adelantes.',
    level: 1
  },
  {
    id: 'curva-cerrada-derecha',
    family: 'advertencia',
    shape: 'diamond',
    icon: 'turn_sharp_right',
    name: 'Curva muy cerrada a la derecha',
    meaning: 'La curva tiene un radio menor: exige mucha menos velocidad.',
    key: 'Sin reducir de verdad, el auto se abre hacia la berma o el carril contrario.',
    level: 2
  },
  {
    id: 'curva-cerrada-izquierda',
    family: 'advertencia',
    shape: 'diamond',
    icon: 'turn_sharp_left',
    name: 'Curva muy cerrada a la izquierda',
    meaning: 'La curva tiene un radio menor: exige mucha menos velocidad.',
    key: 'Si la señal tiene una flecha más angulosa, la curva es más peligrosa que la normal.',
    level: 2
  },
  {
    id: 'curvas-sucesivas',
    family: 'advertencia',
    shape: 'diamond',
    icon: 'timeline',
    name: 'Zona de curvas',
    meaning: 'Vienen varias curvas seguidas en sentidos alternados.',
    key: 'No adelantes en una zona de curvas: la siguiente puede aparecer antes de que termines.',
    level: 2
  },
  {
    id: 'pendiente-subida',
    family: 'advertencia',
    shape: 'diamond',
    icon: 'trending_up',
    name: 'Pendiente fuerte en subida',
    meaning: 'Viene una subida pronunciada.',
    key: 'Con carga o en un vehículo liviano, sube con anticipación y sin detenerte a mitad de camino.',
    level: 2
  },
  {
    id: 'pendiente-bajada',
    family: 'advertencia',
    shape: 'diamond',
    icon: 'trending_down',
    name: 'Pendiente fuerte en bajada',
    meaning: 'Viene una bajada pronunciada.',
    key: 'Baja con marcha puesta y freno motor; frenar todo el camino sobrecalienta los frenos.',
    level: 2
  },
  {
    id: 'pendiente-subida-camion',
    family: 'advertencia',
    shape: 'diamond',
    icon: 'local_shipping',
    name: 'Pendiente fuerte en subida para camiones',
    meaning: 'Viene una subida pronunciada especialmente exigente para vehículos pesados.',
    key: 'En un camión, la subida se toma con la marcha adecuada desde abajo: cambiar a mitad la cuesta es perderla.',
    level: 3
  },
  {
    id: 'pendiente-bajada-camion',
    family: 'advertencia',
    shape: 'diamond',
    icon: 'local_shipping',
    name: 'Pendiente fuerte en bajada para camiones',
    meaning: 'Viene una bajada pronunciada especialmente peligrosa para vehículos pesados.',
    key: 'En un camión, la bajada se toma con marcha corta y freno motor desde arriba: el sobrecalentamiento de frenos es mortal.',
    level: 3
  },
  {
    id: 'angostamiento',
    family: 'advertencia',
    shape: 'diamond',
    icon: 'unfold_less',
    name: 'Angostamiento de calzada',
    meaning: 'La vía se estrecha más adelante.',
    key: 'Reduce y verifica que el espacio alcance para ti y para quien viene al lado.',
    level: 2
  },
  {
    id: 'puente-angosto',
    family: 'advertencia',
    shape: 'diamond',
    icon: 'unfold_less',
    name: 'Puente angosto',
    meaning: 'El puente tiene menos ancho que la vía.',
    key: 'No adelantes ni cruces junto a un vehículo grande: no hay espacio para dos.',
    level: 2
  },
  {
    id: 'resalto',
    family: 'advertencia',
    shape: 'diamond',
    icon: 'height',
    name: 'Resalto',
    meaning: 'Hay un resalto o lomo de toro en la calzada.',
    key: 'Bajar la velocidad protege la suspensión y a los peatones que cruzan cerca.',
    level: 1
  },
  {
    id: 'resaltos-sucesivos',
    family: 'advertencia',
    shape: 'diamond',
    face: 'PRÓXIMOS m',
    icon: 'height',
    name: 'Resaltos sucesivos',
    meaning: 'Vienen varios resaltos seguidos.',
    key: 'Mantén una velocidad baja y constante: acelerar entre uno y otro solo castiga el auto.',
    level: 2
  },
  {
    id: 'zona-escuela',
    family: 'advertencia',
    shape: 'diamond',
    icon: 'school',
    name: 'Zona de escuela',
    meaning: 'Cerca hay un establecimiento educacional.',
    key: 'Ahí la velocidad baja a 30 km/h en horario escolar: un niño puede aparecer entre autos.',
    level: 1
  },
  {
    id: 'ninos-jugando',
    family: 'advertencia',
    shape: 'diamond',
    icon: 'child_care',
    name: 'Niños jugando',
    meaning: 'Zona donde habitualmente juegan niños en la calle o cerca de ella.',
    key: 'Un niño corre sin medir distancias: la única defensa es ir lento y con el pie sobre el freno.',
    level: 2
  },
  {
    id: 'animales',
    family: 'advertencia',
    shape: 'diamond',
    icon: 'pets',
    name: 'Animales en la vía',
    meaning: 'Pueden aparecer animales en la calzada.',
    key: 'No esquives con el volante: frena derecho. Un giro brusco puede ser peor que el impacto.',
    level: 2
  },
  {
    id: 'ciclistas',
    family: 'advertencia',
    shape: 'diamond',
    icon: 'pedal_bike',
    name: 'Ciclistas en la vía',
    meaning: 'Circulan ciclistas en el sector.',
    key: 'Al adelantar, deja al menos 1,5 metros de distancia lateral.',
    level: 1
  },
  {
    id: 'zona-peatones',
    family: 'advertencia',
    shape: 'diamond',
    icon: 'directions_walk',
    name: 'Zona de peatones',
    meaning: 'Sector con alta presencia de peatones.',
    key: 'El peatón tiene preferencia en los cruces: aquí se cede, no se toca la bocina.',
    level: 2
  },
  {
    id: 'barreras',
    family: 'advertencia',
    shape: 'diamond',
    icon: 'fence',
    name: 'Barreras',
    meaning: 'Más adelante hay barreras que pueden cerrar la vía, como un paso a nivel.',
    key: 'Una barrera cerrada se respeta siempre: nunca la rodees.',
    level: 2
  },
  {
    id: 'fin-mediana',
    family: 'advertencia',
    shape: 'diamond',
    icon: 'call_merge',
    name: 'Fin de mediana',
    meaning: 'Termina la mediana: la calzada se junta en una sola vía.',
    key: 'Se acaba la separación física: verifica el espejo antes de que desaparezca.',
    level: 2
  },
  {
    id: 'cruce-ferroviario-barreras',
    family: 'advertencia',
    shape: 'diamond',
    icon: 'train',
    name: 'Cruce ferroviario con barreras',
    meaning: 'Hay un cruce de ferrocarril con barreras más adelante.',
    key: 'Aunque las barreras estén arriba, detente, mira y escucha antes de cruzar.',
    level: 2
  },
  {
    id: 'cruce-ferroviario-sin-barreras',
    family: 'advertencia',
    shape: 'diamond',
    icon: 'train',
    name: 'Cruce ferroviario sin barreras',
    meaning: 'Cruce de ferrocarril sin barreras ni señales automáticas.',
    key: 'Sin barreras, la única protección es tu mirada: detente siempre.',
    level: 3
  },
  {
    id: 'semaforo',
    family: 'advertencia',
    shape: 'diamond',
    icon: 'traffic',
    name: 'Proximidad de semáforo',
    meaning: 'Más adelante hay un semáforo.',
    key: 'Anticipa: llegar acelerando a un semáforo es elegir entre frenar fuerte o pasarse el rojo.',
    level: 1
  },
  {
    id: 'viento-lateral',
    family: 'advertencia',
    shape: 'diamond',
    icon: 'air',
    name: 'Viento lateral',
    meaning: 'Sector expuesto a ráfagas laterales fuertes.',
    key: 'Reduce y sujeta el volante: una ráfaga puede sacarte de la pista en un segundo.',
    level: 2
  },
  {
    id: 'pavimento-resbaladizo',
    family: 'advertencia',
    shape: 'diamond',
    icon: 'water_drop',
    name: 'Pavimento resbaladizo',
    meaning: 'La calzada puede perder adherencia, con lluvia o humedad.',
    key: 'Aumenta la distancia y frena suave: la frenada de siempre no alcanza.',
    level: 1
  },
  {
    id: 'gravilla',
    family: 'advertencia',
    shape: 'diamond',
    icon: 'grain',
    name: 'Proyección de gravilla',
    meaning: 'Puede haber piedras sueltas que salten al paso.',
    key: 'Baja la velocidad y no sigas de cerca a otro vehículo: te puede romper el parabrisas.',
    level: 2
  },
  {
    id: 'derrumbes',
    family: 'advertencia',
    shape: 'diamond',
    icon: 'landslide',
    name: 'Zona de derrumbes',
    meaning: 'Sector con riesgo de caída de piedras o tierra.',
    key: 'No te detengas bajo un talud y cruza rápido si está lloviendo con fuerza.',
    level: 3
  },
  {
    id: 'cables-alta-tension',
    family: 'advertencia',
    shape: 'diamond',
    icon: 'electric_bolt',
    name: 'Proximidad de cables de alta tensión',
    meaning: 'Hay cables eléctricos a baja altura en el sector.',
    key: 'Con carga alta o maquinaria, verifica la altura: un contacto es mortal.',
    level: 3
  },

  // — Advertencia: catálogo completo del anexo (págs. 152-156) ——————————
  {
    id: 'zona-curvas-derecha',
    family: 'advertencia',
    shape: 'diamond',
    icon: 'timeline',
    name: 'Zona de curvas a la derecha',
    meaning: 'Vienen curvas sucesivas, la primera a la derecha.',
    key: 'Reduce desde la primera: las siguientes se encadenan sin respiro.',
    level: 2
  },
  {
    id: 'zona-curvas-izquierda',
    family: 'advertencia',
    shape: 'diamond',
    icon: 'timeline',
    name: 'Zona de curvas a la izquierda',
    meaning: 'Vienen curvas sucesivas, la primera a la izquierda.',
    key: 'La visibilidad hacia el frente es mínima: nada de adelantar.',
    level: 2
  },
  {
    id: 'doble-curva-derecha',
    family: 'advertencia',
    shape: 'diamond',
    icon: 'timeline',
    name: 'Curva y contracurva a la derecha',
    meaning: 'Una curva seguida inmediatamente por otra en sentido contrario.',
    key: 'El auto aún está inclinado cuando llega la segunda: entra lento a la primera.',
    level: 2
  },
  {
    id: 'doble-curva-izquierda',
    family: 'advertencia',
    shape: 'diamond',
    icon: 'timeline',
    name: 'Curva y contracurva a la izquierda',
    meaning: 'Una curva seguida inmediatamente por otra en sentido contrario.',
    key: 'No terminas de salir de una cuando ya entra la otra: velocidad mínima.',
    level: 2
  },
  {
    id: 'curva-contracurva-cerrada-derecha',
    family: 'advertencia',
    shape: 'diamond',
    icon: 'alt_route',
    name: 'Curva y contracurva cerrada a la derecha',
    meaning: 'Una curva cerrada seguida de inmediato por una contracurva cerrada.',
    key: 'Dos cerradas seguidas: si sales acelerando de la primera, la segunda te recibe de frente.',
    level: 3
  },
  {
    id: 'curva-contracurva-cerrada-izquierda',
    family: 'advertencia',
    shape: 'diamond',
    icon: 'alt_route',
    name: 'Curva y contracurva cerrada a la izquierda',
    meaning: 'Una curva cerrada seguida de inmediato por una contracurva cerrada.',
    key: 'La segunda curva viene de golpe: termina la primera ya a velocidad de la segunda.',
    level: 3
  },
  {
    id: 'curva-muy-cerrada-derecha',
    family: 'advertencia',
    shape: 'diamond',
    icon: 'u_turn_right',
    name: 'Curva muy cerrada a la derecha',
    meaning: 'Viene una curva tan cerrada que casi invierte el sentido de la marcha.',
    key: 'Es casi un giro en U: tómala como un viraje, no como una curva.',
    level: 2
  },
  {
    id: 'curva-muy-cerrada-izquierda',
    family: 'advertencia',
    shape: 'diamond',
    icon: 'u_turn_left',
    name: 'Curva muy cerrada a la izquierda',
    meaning: 'Viene una curva tan cerrada que casi invierte el sentido de la marcha.',
    key: 'La inercia empuja hacia afuera: entra despacio y mantén la pista.',
    level: 2
  },
  {
    id: 'proximidad-tunel',
    family: 'advertencia',
    shape: 'diamond',
    icon: 'door_front',
    name: 'Proximidad de túnel',
    meaning: 'Viene un túnel más adelante.',
    key: 'Enciende las luces y sácate los lentes de sol antes de entrar.',
    level: 2
  },
  {
    id: 'ribera',
    family: 'advertencia',
    shape: 'diamond',
    icon: 'waves',
    name: 'Ribera sin protección',
    meaning: 'La vía bordea un río, lago o mar sin barrera de contención.',
    key: 'Un despiste aquí no termina en la berma: termina en el agua.',
    level: 3
  },
  {
    id: 'aerodromo',
    family: 'advertencia',
    shape: 'diamond',
    icon: 'flight',
    name: 'Proximidad de aeródromo',
    meaning: 'Aeronaves a baja altura cerca de la vía.',
    key: 'No te distraigas mirando el avión: mantén la vista en la pista.',
    level: 3
  },
  {
    id: 'angostamiento-derecha',
    family: 'advertencia',
    shape: 'diamond',
    icon: 'unfold_less',
    name: 'Angostamiento por la derecha',
    meaning: 'La calzada se estrecha desde el costado derecho.',
    key: 'Quien circula por la pista que desaparece debe ceder e incorporarse con señalización.',
    level: 2
  },
  {
    id: 'angostamiento-izquierda',
    family: 'advertencia',
    shape: 'diamond',
    icon: 'unfold_less',
    name: 'Angostamiento por la izquierda',
    meaning: 'La calzada se estrecha desde el costado izquierdo.',
    key: 'Revisa el espejo izquierdo: la pista se acaba justo donde menos se mira.',
    level: 2
  },
  {
    id: 'ensanchamiento-ambos',
    family: 'advertencia',
    shape: 'diamond',
    icon: 'unfold_more',
    name: 'Ensanchamiento de calzada',
    meaning: 'La vía se ensancha: se agregan pistas.',
    key: 'No cambies de pista sin necesidad: el espacio extra invita a acelerar.',
    level: 3
  },
  {
    id: 'ensanchamiento-derecha',
    family: 'advertencia',
    shape: 'diamond',
    icon: 'unfold_more',
    name: 'Ensanchamiento por la derecha',
    meaning: 'Se agrega una pista por el costado derecho.',
    key: 'Quien se incorpora desde la derecha necesita espacio: anticípalo.',
    level: 3
  },
  {
    id: 'ensanchamiento-izquierda',
    family: 'advertencia',
    shape: 'diamond',
    icon: 'unfold_more',
    name: 'Ensanchamiento por la izquierda',
    meaning: 'Se agrega una pista por el costado izquierdo.',
    key: 'La pista nueva trae vehículos más rápidos: quédate a la derecha si vas lento.',
    level: 3
  },
  {
    id: 'peso-maximo-advertencia',
    family: 'advertencia',
    shape: 'diamond',
    face: '10 TON',
    icon: 'local_shipping',
    name: 'Peso máximo más adelante',
    meaning: 'Advierte de una restricción de peso más adelante.',
    key: 'Si tu carga supera el límite, planea el desvío antes de llegar.',
    level: 3
  },
  {
    id: 'altura-maxima-advertencia',
    family: 'advertencia',
    shape: 'diamond',
    face: '4,2 m',
    name: 'Altura máxima más adelante',
    meaning: 'Advierte de una restricción de altura más adelante.',
    key: 'Mide tu carga antes del túnel, no dentro de él.',
    level: 3
  },
  {
    id: 'ancho-maximo-advertencia',
    family: 'advertencia',
    shape: 'diamond',
    face: '2,4 m',
    name: 'Ancho máximo más adelante',
    meaning: 'Advierte de una restricción de ancho más adelante.',
    key: 'Con carga sobresaliente, busca la ruta permitida antes de que no haya vuelta atrás.',
    level: 3
  },
  {
    id: 'largo-maximo-advertencia',
    family: 'advertencia',
    shape: 'diamond',
    icon: 'local_shipping',
    name: 'Largo máximo más adelante',
    meaning: 'Advierte de una restricción de largo más adelante.',
    key: 'Un camión largo en una curva corta invade todo el cruce.',
    level: 3
  },
  {
    id: 'inicio-mediana',
    family: 'advertencia',
    shape: 'diamond',
    icon: 'call_split',
    name: 'Inicio de mediana',
    meaning: 'Comienza una mediana: la calzada se divide en dos.',
    key: 'Mantente a la derecha de la mediana según tu sentido.',
    level: 3
  },
  {
    id: 'ubicacion-resalto',
    family: 'advertencia',
    shape: 'diamond',
    icon: 'height',
    name: 'Ubicación del resalto',
    meaning: 'Indica el punto exacto donde está el resalto.',
    key: 'Llega al resalto a la velocidad que pide: no es para saltarlo, es para cruzarlo.',
    level: 3
  },
  {
    id: 'baden',
    family: 'advertencia',
    shape: 'diamond',
    icon: 'waves',
    name: 'Badén',
    meaning: 'Hay un badén o depresión en la calzada.',
    key: 'Cruza despacio: un badén tomado rápido golpea el chasis y descontrola.',
    level: 1
  },
  {
    id: 'zona-avalanchas',
    family: 'advertencia',
    shape: 'diamond',
    icon: 'ac_unit',
    name: 'Zona de avalanchas',
    meaning: 'Sector con riesgo de avalanchas de nieve o piedras.',
    key: 'En invierno, infórmate del estado de la ruta antes de entrar.',
    level: 3
  },
  {
    id: 'peligro',
    family: 'advertencia',
    shape: 'diamond',
    face: 'PELIGRO',
    icon: 'priority_high',
    name: 'Peligro',
    meaning: 'Peligro no especificado: extrema la precaución.',
    key: 'Cuando la señal no te dice qué viene, la respuesta es la misma: baja la velocidad.',
    level: 1
  },
  {
    id: 'proximidad-rotonda',
    family: 'advertencia',
    shape: 'diamond',
    icon: 'autorenew',
    name: 'Proximidad de rotonda',
    meaning: 'Viene una rotonda: prepárate para ceder el paso.',
    key: 'Cede a quien ya circula dentro de la rotonda.',
    level: 2
  },
  {
    id: 'cruce-caminos',
    family: 'advertencia',
    shape: 'diamond',
    icon: 'add',
    name: 'Cruce de caminos',
    meaning: 'Se acerca un cruce donde otra vía te atraviesa.',
    key: 'En un cruce sin semáforo rige la prioridad a la derecha, salvo señalización contraria.',
    level: 2
  },
  {
    id: 'bifurcacion-t',
    family: 'advertencia',
    shape: 'diamond',
    icon: 'call_split',
    name: 'Bifurcación en T',
    meaning: 'La vía termina en un cruce en T: solo puedes seguir a la izquierda o a la derecha.',
    key: 'En la T debes elegir un lado: reduce y cede según la prioridad del cruce.',
    level: 2
  },
  {
    id: 'bifurcacion-y',
    family: 'advertencia',
    shape: 'diamond',
    icon: 'fork_right',
    name: 'Bifurcación en Y',
    meaning: 'La vía se divide en dos ramales.',
    key: 'Decide el ramal con tiempo: el que cambia de pista a última hora provoca el choque.',
    level: 2
  },
  {
    id: 'incorporacion-lateral',
    family: 'advertencia',
    shape: 'diamond',
    icon: 'fork_right',
    name: 'Incorporación de tránsito lateral',
    meaning: 'Otra vía se une a la tuya desde el costado.',
    key: 'Facilita la incorporación: quien viene por el ramal necesita espacio para entrar.',
    level: 2
  },
  {
    id: 'dos-sentidos',
    family: 'advertencia',
    shape: 'diamond',
    icon: 'swap_vert',
    name: 'Dos sentidos de tránsito',
    meaning: 'Más adelante la vía recibe tránsito en sentido contrario.',
    key: 'Después de una pista de un sentido, el frente vuelve a existir: no adelantes.',
    level: 2
  },
  {
    id: 'maquinaria-agricola',
    family: 'advertencia',
    shape: 'diamond',
    icon: 'agriculture',
    name: 'Maquinaria agrícola',
    meaning: 'Circulan tractores y maquinaria en el sector.',
    key: 'Un tractor puede ir a 20 km/h: frena con tiempo y adelanta solo con vista libre.',
    level: 2
  },
  {
    id: 'carretelas',
    family: 'advertencia',
    shape: 'diamond',
    icon: 'agriculture',
    name: 'Carretelas en la vía',
    meaning: 'Circulan carretelas de tracción animal.',
    key: 'La carretela no frena ni acelera como tú: guarda distancia.',
    level: 3
  },
  {
    id: 'ciervos',
    family: 'advertencia',
    shape: 'diamond',
    icon: 'pets',
    name: 'Animales silvestres',
    meaning: 'Pueden cruzar animales silvestres, como ciervos.',
    key: 'Un ciervo cruza en grupo: si ves uno, espera a los demás.',
    level: 3
  },
  {
    id: 'proximidad-paso-cebra',
    family: 'advertencia',
    shape: 'diamond',
    icon: 'directions_walk',
    name: 'Proximidad de paso de cebra',
    meaning: 'Viene un cruce peatonal demarcado.',
    key: 'Reduce y busca peatones: en el cebra ellos tienen la prioridad.',
    level: 1
  },
  {
    id: 'proximidad-ceda-el-paso',
    family: 'advertencia',
    shape: 'diamond',
    icon: 'change_history',
    name: 'Proximidad de señal Ceda el paso',
    meaning: 'Más adelante hay una señal Ceda el paso.',
    key: 'No llegues al cruce a velocidad de "ya freno yo": llega listo para ceder.',
    level: 2
  },
  {
    id: 'proximidad-pare',
    family: 'advertencia',
    shape: 'diamond',
    icon: 'stop',
    name: 'Proximidad de señal PARE',
    meaning: 'Más adelante hay una señal PARE.',
    key: 'Empieza a bajar la velocidad: la detención total no se improvisa.',
    level: 2
  },
  {
    id: 'cruce-ciclista',
    family: 'advertencia',
    shape: 'diamond',
    icon: 'pedal_bike',
    name: 'Cruce de ciclistas',
    meaning: 'Los ciclistas cruzan la calzada en ese punto.',
    key: 'La bicicleta aparece rápido y sin ruido: mira el espejo y los costados.',
    level: 1
  },
  {
    id: 'salida-bomberos',
    family: 'advertencia',
    shape: 'diamond',
    icon: 'fire_truck',
    name: 'Salida de carro de bomberos',
    meaning: 'De un cuartel pueden salir vehículos de emergencia.',
    key: 'Mantén libre la salida: un carro bombero no puede esperar.',
    level: 2
  },
  {
    id: 'desnivel',
    family: 'advertencia',
    shape: 'diamond',
    icon: 'height',
    name: 'Desnivel severo',
    meaning: 'Hay un desnivel brusco en la calzada.',
    key: 'El auto puede despegar o raspar: cruza a baja velocidad.',
    level: 2
  },
  {
    id: 'cruz-san-andres',
    family: 'advertencia',
    shape: 'x',
    face: 'FERROCARRIL 2 VÍAS',
    icon: 'close',
    name: 'Cruz de San Andrés',
    meaning: 'Cruce ferroviario: detente y verifica que no venga el tren.',
    key: 'Es la señal de "mira tú mismo": el tren no va a detenerse por ti.',
    level: 1
  },

  // — Informativas ————————————————————————————————————————————————
  {
    id: 'estacionamiento-permitido',
    family: 'informativa',
    shape: 'rectBlue',
    face: 'E',
    name: 'Estacionamiento permitido',
    meaning: 'Está permitido estacionar en el sector señalizado.',
    key: 'Permitido no significa gratuito ni libre de restricciones horarias: lee la placa.',
    level: 1
  },
  {
    id: 'telefono-emergencia',
    family: 'informativa',
    shape: 'rectBlue',
    icon: 'phone',
    name: 'Teléfono de emergencia',
    meaning: 'Hay un teléfono SOS en ese punto de la vía.',
    key: 'En autopista, el teléfono SOS indica tu ubicación exacta; el celular no siempre puede.',
    level: 2
  },
  {
    id: 'primeros-auxilios',
    family: 'informativa',
    shape: 'rectWhite',
    icon: 'local_hospital',
    name: 'Primeros auxilios / Hospital',
    meaning: 'Indica la ubicación de un servicio de salud.',
    key: 'En una emergencia, saberlo antes de necesitarlo ahorra minutos que importan.',
    level: 1
  },
  {
    id: 'servicios-higienicos',
    family: 'informativa',
    shape: 'rectBlue',
    icon: 'wc',
    name: 'Servicios higiénicos',
    meaning: 'Hay baños públicos en el sector.',
    key: 'En viajes largos, una parada planificada es parte de la conducción segura.',
    level: 1
  },
  {
    id: 'alimentacion',
    family: 'informativa',
    shape: 'rectBlue',
    icon: 'restaurant',
    name: 'Alimentación',
    meaning: 'Hay un lugar para comer cerca.',
    key: 'Comer y descansar cada dos horas reduce la fatiga en viajes largos.',
    level: 1
  },
  {
    id: 'alojamiento',
    family: 'informativa',
    shape: 'rectBlue',
    icon: 'hotel',
    name: 'Alojamiento',
    meaning: 'Hay un lugar para dormir cerca.',
    key: 'Si el sueño aparece en la ruta, un alojamiento cercano es la respuesta correcta.',
    level: 1
  },
  {
    id: 'aeropuerto',
    family: 'informativa',
    shape: 'rectBlue',
    icon: 'flight',
    name: 'Aeropuerto o aeródromo',
    meaning: 'Indica la dirección de un aeropuerto.',
    key: 'Zona de tránsito mixto: atención a vehículos lentos y peatones con equipaje.',
    level: 2
  },
  {
    id: 'telefono-publico',
    family: 'informativa',
    shape: 'rectBlue',
    icon: 'phone',
    name: 'Teléfono público',
    meaning: 'Hay un teléfono de uso público.',
    key: 'Hoy casi nadie lo usa, pero sigue indicado en la vía.',
    level: 3
  },
  {
    id: 'ruta-alternativa',
    family: 'informativa',
    shape: 'rectGreen',
    face: 'A AV. ORIENTE',
    icon: 'alt_route',
    name: 'Ruta alternativa',
    meaning: 'Indica un camino alternativo al destino.',
    key: 'En un corte o taco, seguir la ruta alternativa es más seguro que improvisar.',
    level: 2
  },
  {
    id: 'salida-autopista',
    family: 'informativa',
    shape: 'rectBlue',
    icon: 'logout',
    name: 'Salida de autopista',
    meaning: 'Anuncia la salida inmediata o lateral derecha.',
    key: 'Se avisa a 300, 200 y 100 metros: si la ves tarde, sigue y usa la próxima, no cruces de pista.',
    level: 2
  },
  {
    id: 'nombre-calle',
    family: 'informativa',
    shape: 'rectWhite',
    icon: 'signpost',
    name: 'Nombre y numeración de calle',
    meaning: 'Identifica la vía en la que estás o el cruce que enfrentas.',
    key: 'Antes de girar, confirma la calle: una vuelta errada en hora punta cuesta caro.',
    level: 2
  },
  {
    id: 'inicio-autopista',
    family: 'informativa',
    shape: 'rectBlue',
    icon: 'add_road',
    name: 'Inicio de autopista',
    meaning: 'Comienza el régimen de autopista: velocidades y reglas distintas.',
    key: 'Aquí empiezan los límites altos y el ingreso solo por pistas de aceleración.',
    level: 2
  },

  // — Informativas: catálogo completo del anexo (págs. 156-159) —————————
  {
    id: 'salida-inmediata',
    family: 'informativa',
    shape: 'rectBlue',
    face: 'SALIDA 23',
    icon: 'logout',
    name: 'Salida inmediata',
    meaning: 'La salida de autopista está exactamente aquí.',
    key: 'Si no estabas en la pista de salida, sigue: cruzar a última hora es el accidente típico.',
    level: 2
  },
  {
    id: 'balizas-acercamiento',
    family: 'informativa',
    shape: 'rectBlue',
    face: '300 · 200 · 100 m',
    icon: 'chevron_right',
    name: 'Balizas de acercamiento',
    meaning: 'Marcan la distancia a la salida: 300, 200 y 100 metros.',
    key: 'Cada baliza es una oportunidad para cambiarte a la pista de salida con tiempo.',
    level: 2
  },
  {
    id: 'confirmacion',
    family: 'informativa',
    shape: 'rectBlue',
    icon: 'straighten',
    name: 'Señal de confirmación',
    meaning: 'Confirma los destinos y distancias de la ruta que llevas.',
    key: 'Te dice que vas bien y cuánto falta: úsala para planificar descansos.',
    level: 3
  },
  {
    id: 'direccion',
    family: 'informativa',
    shape: 'rectBlue',
    icon: 'arrow_forward',
    name: 'Señal de dirección',
    meaning: 'Indica hacia dónde virar para llegar a los destinos que nombra.',
    key: 'Decide tu pista según el destino: la flecha no espera.',
    level: 3
  },
  {
    id: 'localizacion',
    family: 'informativa',
    shape: 'rectBlue',
    icon: 'location_on',
    name: 'Señal de localización',
    meaning: 'Nombra el lugar en el que te encuentras.',
    key: 'En una emergencia, leer esta señal te dice exactamente dónde pedir ayuda.',
    level: 3
  },
  {
    id: 'escudo-ruta',
    family: 'informativa',
    shape: 'shield',
    face: '68',
    icon: 'shield',
    name: 'Escudo de numeración de caminos',
    meaning: 'Identifica la ruta por su número.',
    key: 'Memorizar el número de tu ruta evita salir en la salida equivocada.',
    level: 3
  },
  {
    id: 'acantilado',
    family: 'informativa',
    shape: 'rectBrown',
    icon: 'waves',
    name: 'Acantilado',
    meaning: 'Atractivo turístico: acantilado con vista al mar.',
    key: 'Zona de miradores: estaciona donde corresponde, no en la berma.',
    level: 3
  },
  {
    id: 'casino',
    family: 'informativa',
    shape: 'rectBrown',
    icon: 'casino',
    name: 'Casino',
    meaning: 'Atractivo turístico: casino de juegos.',
    key: 'Señal de turismo: no es una instrucción de tránsito.',
    level: 3
  },
  {
    id: 'cabalgata',
    family: 'informativa',
    shape: 'rectBrown',
    icon: 'pets',
    name: 'Cabalgata',
    meaning: 'Atractivo turístico: paseos a caballo.',
    key: 'Si hay caballos cerca de la vía, baja la velocidad: se asustan.',
    level: 3
  },
  {
    id: 'artesania',
    family: 'informativa',
    shape: 'rectBrown',
    icon: 'palette',
    name: 'Artesanía',
    meaning: 'Atractivo turístico: feria o mercado de artesanía.',
    key: 'El estacionamiento cerca de ferias se llena: llega con calma.',
    level: 3
  },
  {
    id: 'buceo',
    family: 'informativa',
    shape: 'rectBrown',
    icon: 'scuba_diving',
    name: 'Buceo',
    meaning: 'Atractivo turístico: centro de buceo.',
    key: 'Señal informativa de turismo: no cambia las reglas de la vía.',
    level: 3
  },
  {
    id: 'canopy',
    family: 'informativa',
    shape: 'rectBrown',
    icon: 'forest',
    name: 'Canopy',
    meaning: 'Atractivo turístico: tirolesa o canopy.',
    key: 'Sigue tu ruta: la señal turística solo te informa.',
    level: 3
  },
  {
    id: 'salida-lateral-derecha',
    family: 'informativa',
    shape: 'rectBlue',
    icon: 'logout',
    name: 'Salida lateral derecha',
    meaning: 'Hay una salida hacia la derecha de la autopista.',
    key: 'Sal de la autopista solo por la pista de salida, nunca desde la pista rápida.',
    level: 2
  },
  {
    id: 'fin-autopista',
    family: 'informativa',
    shape: 'rectBlue',
    icon: 'add_road',
    slash: true,
    name: 'Fin de autopista',
    meaning: 'Termina el régimen de autopista.',
    key: 'Bajan los límites y aparecen cruces: reajusta tu velocidad.',
    level: 2
  },
  {
    id: 'retorno-autopista',
    family: 'informativa',
    shape: 'rectBlue',
    icon: 'u_turn_left',
    name: 'Retorno en autopista',
    meaning: 'Punto habilitado para dar la vuelta y volver por la misma autopista.',
    key: 'El retorno es solo para eso: no es una zona de adelantamiento.',
    level: 2
  },
  {
    id: 'autopista-televia',
    family: 'informativa',
    shape: 'rectBlue',
    icon: 'nfc',
    name: 'Autopista con televía',
    meaning: 'Autopista con cobro electrónico de peaje.',
    key: 'Si no tienes tag, usa la pista de pago manual: pasar sin pagar es infracción.',
    level: 2
  },
  {
    id: 'plaza-peaje',
    family: 'informativa',
    shape: 'rectBlue',
    icon: 'toll',
    name: 'Plaza de peaje',
    meaning: 'Se acerca una plaza de peaje.',
    key: 'Reduce y elige tu pista con tiempo: elegir mal cuesta caro y genera taco.',
    level: 2
  },
  {
    id: 'parada-mixta',
    family: 'informativa',
    shape: 'rectGreen',
    icon: 'directions_bus',
    name: 'Parada mixta',
    meaning: 'Parada compartida de buses y taxis.',
    key: 'No estaciones ni te detengas en la parada: bloqueas a todos.',
    level: 2
  },
  {
    id: 'pista-solo-buses',
    family: 'informativa',
    shape: 'rectGreen',
    icon: 'directions_bus',
    name: 'Pista solo buses',
    meaning: 'Pista exclusiva de buses.',
    key: 'Entrar a la pista de buses te expone a una multa y frena a decenas de personas.',
    level: 1
  },
  {
    id: 'control-fotografico',
    family: 'informativa',
    shape: 'rectBlue',
    icon: 'photo_camera',
    name: 'Control fotográfico',
    meaning: 'Hay fiscalización fotográfica de infracciones en el sector.',
    key: 'No es para asustarte: es para que respetes la norma todo el tramo, no solo frente al inspector.',
    level: 3
  },
  {
    id: 'control-camara',
    family: 'informativa',
    shape: 'rectGreen',
    face: 'CONTROL DE VELOCIDAD',
    icon: 'photo_camera',
    name: 'Control con cámara',
    meaning: 'La velocidad se fiscaliza con cámara en ese tramo.',
    key: 'El radar no avisa dos veces: mantén la velocidad correcta desde antes.',
    level: 2
  },
  {
    id: 'zona-espera-ciclos',
    family: 'informativa',
    shape: 'rectBlue',
    icon: 'pedal_bike',
    name: 'Zona de espera especial para ciclos',
    meaning: 'Espacio adelantado en el cruce donde los ciclistas esperan el verde.',
    key: 'Detente antes de la zona: ese espacio no es tuyo aunque esté vacío.',
    level: 2
  },
  {
    id: 'zona-espera-motos',
    family: 'informativa',
    shape: 'rectGreen',
    icon: 'two_wheeler',
    name: 'Zona de espera adelantada para motos',
    meaning: 'Espacio adelantado donde las motos esperan el semáforo.',
    key: 'No avances sobre la zona de motos: ellas arrancan antes que tú.',
    level: 2
  },
  {
    id: 'zona-espera-motos-buses',
    family: 'informativa',
    shape: 'rectGreen',
    face: 'ZONA ESPERA MOTOS',
    icon: 'two_wheeler',
    name: 'Zona de espera adelantada para motos y buses',
    meaning: 'Espacio adelantado donde motos y buses esperan el semáforo.',
    key: 'Detente antes de la zona marcada: buses y motos la usan para partir primero.',
    level: 2
  },
  {
    id: 'zona-calmada',
    family: 'informativa',
    shape: 'rectBlue',
    face: 'ZONA 30',
    name: 'Zona 30 de tránsito calmado',
    meaning: 'Zona urbana calmada con velocidad máxima de 30 km/h.',
    key: 'A 30 km/h conviven autos, bicicletas y peatones: esa es la idea.',
    level: 1
  },
  {
    id: 'fin-zona-calmada',
    family: 'informativa',
    shape: 'rectBlue',
    face: 'FIN ZONA 30',
    slash: true,
    name: 'Fin de zona 30',
    meaning: 'Termina la zona calmada: vuelve el límite normal de la vía.',
    key: 'El fin de la zona 30 no es una pista de carreras: acelera de a poco.',
    level: 2
  },
  {
    id: 'solo-bicicletas',
    family: 'informativa',
    shape: 'circleBlue',
    icon: 'pedal_bike',
    name: 'Solo bicicletas',
    meaning: 'Vía exclusiva para bicicletas.',
    key: 'El auto no pertenece ahí: busca la calzada.',
    level: 1
  },
  {
    id: 'inicio-ciclobanda',
    family: 'informativa',
    shape: 'rectBlue',
    icon: 'pedal_bike',
    name: 'Inicio de ciclobanda',
    meaning: 'Comienza una ciclobanda demarcada en la calzada.',
    key: 'Respeta la franja: la ciclobanda es pista de bicicletas, no tu atajo.',
    level: 2
  },
  {
    id: 'fin-ciclobanda',
    family: 'informativa',
    shape: 'rectBlue',
    icon: 'pedal_bike',
    slash: true,
    name: 'Fin de ciclobanda',
    meaning: 'Termina la ciclobanda demarcada.',
    key: 'Aunque la franja termine, los ciclistas siguen circulando: cede igual.',
    level: 3
  },
  {
    id: 'fin-ciclovia',
    family: 'informativa',
    shape: 'rectBlue',
    icon: 'pedal_bike',
    slash: true,
    name: 'Fin de ciclovía',
    meaning: 'Termina la ciclovía segregada.',
    key: 'Desde aquí las bicicletas comparten la calle contigo.',
    level: 3
  },
  {
    id: 'ciclocalle',
    family: 'informativa',
    shape: 'rectBlue',
    icon: 'pedal_bike',
    name: 'Ciclocalle',
    meaning: 'Calle donde la bicicleta tiene prioridad y el auto circula a su ritmo.',
    key: 'En una ciclocalle el auto es visita: 30 km/h y cede a las bicis.',
    level: 2
  },

  // — Transitorias ————————————————————————————————————————————————
  {
    id: 'trabajos-en-la-via',
    family: 'transitoria',
    shape: 'diamond',
    icon: 'construction',
    name: 'Trabajos en la vía',
    meaning: 'Advierte de trabajos más adelante. Es la única transitoria amarilla.',
    key: 'Baja la velocidad desde la señal: los trabajadores están en la calzada.',
    level: 1
  },
  {
    id: 'desvio',
    family: 'transitoria',
    shape: 'rectOrange',
    face: 'DESVÍO',
    icon: 'alt_route',
    name: 'Desvío',
    meaning: 'La ruta habitual está cerrada: se debe seguir otro camino.',
    key: 'Sigue la señalización del desvío aunque tu GPS diga otra cosa.',
    level: 2
  },
  {
    id: 'banderero',
    family: 'transitoria',
    shape: 'diamondOrange',
    icon: 'front_hand',
    name: 'Banderero',
    meaning: 'Una persona regula el paso de forma manual.',
    key: 'Su orden manda sobre la señalización: detente donde él indique.',
    level: 2
  },
  {
    id: 'fin-trabajos',
    family: 'transitoria',
    shape: 'diamondOrange',
    face: 'FIN TRABAJOS',
    icon: 'construction',
    slash: true,
    name: 'Fin de trabajos en la vía',
    meaning: 'Termina la zona de trabajos.',
    key: 'Recuperar la velocidad normal no es acelerar a fondo: hazlo de a poco.',
    level: 2
  },
  {
    id: 'maquinaria',
    family: 'transitoria',
    shape: 'diamondOrange',
    icon: 'agriculture',
    name: 'Tránsito de maquinaria',
    meaning: 'Circula maquinaria agrícola o de obra en el sector.',
    key: 'Un tractor avanza muy lento: adelántalo solo con visibilidad total.',
    level: 2
  },
  {
    id: 'proximidad-desvio',
    family: 'transitoria',
    shape: 'rectOrange',
    face: 'DESVÍO A XXX M',
    name: 'Proximidad de desvío',
    meaning: 'Se acerca un desvío en la vía.',
    key: 'Elige la pista correcta con tiempo; el desvío no espera.',
    level: 3
  },

  // — Transitorias: catálogo completo del anexo (pág. 160) ——————————————
  {
    id: 'curva-derecha-transitoria',
    family: 'transitoria',
    shape: 'diamondOrange',
    icon: 'turn_right',
    name: 'Curva a la derecha (transitoria)',
    meaning: 'Por los trabajos, viene una curva a la derecha.',
    key: 'La geometría cambió por la obra: la curva puede ser más cerrada de lo que recuerdas.',
    level: 3
  },
  {
    id: 'curva-cerrada-izquierda-transitoria',
    family: 'transitoria',
    shape: 'diamondOrange',
    icon: 'turn_sharp_left',
    name: 'Curva muy cerrada a la izquierda (transitoria)',
    meaning: 'Por los trabajos, viene una curva muy cerrada a la izquierda.',
    key: 'Una curva nueva y cerrada en una ruta conocida sorprende: reduce ya.',
    level: 3
  },
  {
    id: 'baden-transitoria',
    family: 'transitoria',
    shape: 'diamondOrange',
    icon: 'waves',
    name: 'Badén (transitorio)',
    meaning: 'Por los trabajos hay un badén temporal.',
    key: 'Las placas temporales no perdonan: cruza como si la calzada se hubiera roto.',
    level: 3
  },
  {
    id: 'ancho-maximo-transitoria',
    family: 'transitoria',
    shape: 'diamondOrange',
    face: '2,4 m',
    name: 'Ancho máximo (transitorio)',
    meaning: 'El ancho máximo permitido durante los trabajos.',
    key: 'Con carga ancha, mejor pregunta antes de entrar a la zona de obra.',
    level: 3
  },
  {
    id: 'derrumbes-transitoria',
    family: 'transitoria',
    shape: 'diamondOrange',
    icon: 'landslide',
    name: 'Zona de derrumbes (transitoria)',
    meaning: 'Riesgo de derrumbes durante los trabajos.',
    key: 'No te detengas bajo el talud: cruza sin pausa.',
    level: 3
  },
  {
    id: 'gravilla-transitoria',
    family: 'transitoria',
    shape: 'diamondOrange',
    icon: 'grain',
    name: 'Proyección de gravilla (transitoria)',
    meaning: 'Hay gravilla suelta por los trabajos.',
    key: 'La gravilla se pega a las ruedas y salta: guarda distancia.',
    level: 3
  },
  {
    id: 'peligro-transitoria',
    family: 'transitoria',
    shape: 'diamondOrange',
    face: 'PELIGRO',
    icon: 'priority_high',
    name: 'Peligro (transitorio)',
    meaning: 'Peligro no especificado en la zona de trabajos.',
    key: 'En obra, lo que no se ve es lo que golpea: velocidad mínima.',
    level: 2
  },
  {
    id: 'fin-desvio',
    family: 'transitoria',
    shape: 'rectOrange',
    face: 'FIN DESVÍO',
    name: 'Fin de desvío',
    meaning: 'Termina el desvío: se retoma la ruta habitual.',
    key: 'Reincorporarte a la vía normal también se hace cediendo el paso.',
    level: 3
  }
];
