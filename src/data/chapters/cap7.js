// src/data/chapters/cap7.js
// Capítulo 7 — Conducción en circunstancias especiales (CONASET 2026, págs. 109-126)

export const cap7 = {
  id: 'cap7',
  number: 7,
  title: 'Conducción en circunstancias especiales',
  tagline: 'Oscuridad, lluvia, niebla, carga y autopistas: cómo mantener el control cuando la vía te exige más',
  icon: 'nightlight',
  image: 'assets/chapters/cap7.webp',
  minutes: 10,
  sections: [
    {
      title: 'Conducir de noche: ver y ser visto',
      blocks: [
        { t: 'p', x: 'El riesgo de siniestro es mayor de noche: vemos menos, distinguimos peor los colores y contornos, y calculamos mal las distancias. El tráfico que viene en sentido contrario parece más lejos de lo que está, y las luces de otros vehículos pueden producirte una ceguera temporal. Si eso ocurre, reduce la velocidad o detén el vehículo hasta recuperar la visión.' },
        { t: 'lead', x: 'En la oscuridad no basta con ver: también tienes que dejarte ver.' },
        { t: 'list', x: [
          'Luces obligatorias desde media hora después de la puesta de sol hasta media hora antes de su salida, y cada vez que la visibilidad lo haga necesario',
          'Luces bajas en las vías urbanas y luces altas en los caminos y vías rurales',
          'En vías interurbanas circula siempre con las luces encendidas, aun de día',
          'Nunca circules usando solo las luces de estacionamiento',
          'Aumenta la distancia con los vehículos que van delante de ti'
        ] },
        { t: 'fact', x: 'Es el margen de tiempo, alrededor de la puesta y de la salida del sol, durante el cual la ley exige circular con las luces encendidas, aunque todavía haya claridad.', stat: '30 min', note: 'media hora después del atardecer y media hora antes del amanecer' },
        { t: 'tip', x: 'Aunque sea de día, enciende las luces bajas: te haces más visible para peatones y para las demás personas conductoras, y aumentan tus posibilidades de ser percibido a tiempo.' }
      ]
    },
    {
      title: 'El manejo de las luces',
      blocks: [
        { t: 'p', x: 'Al cruzarte de noche en una vía no urbana con otro vehículo, cambia a luces bajas para no encandilar a quien lo conduce y dirige la mirada hacia el borde derecho de la calzada. No es necesario bajar las luces ante peatones. Al adelantar, baja las luces al acercarte al vehículo de adelante —con más anticipación si es un bus o camión, porque sus espejos son más grandes— y vuelve a las altas en cuanto no vayas a cegar.' },
        { t: 'list', x: [
          'Baja las luces con anticipación suficiente, pero no demasiado pronto: el espacio entre ambos vehículos debe quedar iluminado',
          'Si te adelantan, ayuda conduciendo con luces altas el mayor tiempo posible y bájalas cuando el otro vehículo aparezca oblicuamente a tu izquierda',
          'Al estacionar de noche en una vía sin alumbrado, enciende las luces de estacionamiento y hazlo siempre al lado derecho, en el sentido del tránsito',
          'Si tu vehículo sufre una falla, instala con anticipación el triángulo de emergencia y enciende las luces intermitentes'
        ] },
        { t: 'tip', x: 'En un cruce con buses o camiones, baja tus luces con más anticipación: quien los conduce va sentado a mayor altura y el encandilamiento le llega antes que a quien maneja un automóvil.' }
      ]
    },
    {
      title: 'Conducción con carga y remolque',
      blocks: [
        { t: 'p', x: 'Una carga pesada modifica la maniobrabilidad de tu vehículo: la aceleración es más lenta, las distancias para detenerse aumentan, el auto se ladea más en las curvas y necesitas más espacio para adelantar. Con peso en la parte trasera, el volante se siente más liviano y el vehículo tiende a girar más de lo esperado; con peso adelante, tiende a girar menos.' },
        { t: 'lead', x: 'Todo lo que no esté bien sujeto dentro del auto puede volverse un proyectil en una frenada.' },
        { t: 'list', x: [
          'No obstruyas la visión de las esquinas traseras ni el campo visual del espejo retrovisor',
          'Nunca dejes objetos duros, con puntas o pesados sueltos en el estante de atrás',
          'Sujeta la carga para que no se desplace al frenar, girar o acelerar',
          'Controla las sujeciones de la parrilla y no la sobrecargues',
          'Con carga extra, revisa la presión y el tamaño de los neumáticos según el manual del vehículo'
        ] },
        { t: 'fact', x: 'Es el peso total máximo que permite la Licencia Clase B para circular con remolque, siempre que el peso del remolque no exceda la tara del vehículo que lo arrastra.', stat: '3.500 kg', note: 'remolque ligero autorizado con Licencia Clase B' },
        { t: 'fact', x: 'Desde esa capacidad de carga, los remolques deben tener frenos propios y, además, un freno de emergencia que actúe automáticamente si se rompe el dispositivo de arrastre.', stat: '750 kg', note: 'frenos obligatorios del remolque' },
        { t: 'tip', x: 'Si el remolque comienza a zigzaguear, suelta el acelerador lentamente hasta recuperar la estabilidad: frenar de golpe empeora el vaivén. Si ves que a un vehículo se le cae parte de la carga, avisa desde un teléfono SOS.' }
      ]
    },
    {
      title: 'Autopistas y túneles',
      blocks: [
        { t: 'p', x: 'En las autopistas y autovías se circula más rápido, así que también hay que pensar más rápido: usa los espejos permanentemente y mantente más alerta que en otras vías. Antes de entrar, asegúrate de que el vehículo pueda desarrollar una velocidad adecuada, que los neumáticos tengan la presión correcta y que el combustible, el aceite y el agua alcancen hasta la próxima estación de servicio.' },
        { t: 'list', x: [
          'Ingresa por la pista de aceleración adaptando tu velocidad al flujo, hasta que se produzca una brecha segura',
          'Quienes ya circulan por la autopista tienen la prioridad; si no hay brecha, detente y espera',
          'Aplica la regla de los tres segundos con el vehículo de adelante: a alta velocidad es imprescindible',
          'Facilita el ingreso de otros vehículos: aligera el acelerador, deja pasar o cambia de pista cuando sea seguro',
          'No te detengas ni estaciones en la autopista ni en sus bermas, salvo emergencia u orden de Carabineros'
        ] },
        { t: 'fact', x: 'La pista de desaceleración se anuncia con señales a 300, 200 y 100 metros de su inicio, y se distingue por líneas segmentadas más anchas que las normales. Al salir, tu velocidad es mayor de lo que crees: 80 km/h pueden parecerte 50.', stat: '300 · 200 · 100 m', note: 'señalización previa de la salida de autopista' },
        { t: 'tip', x: 'Si tu vehículo falla en la autopista, ubícate en la berma lo más lejos posible de la calzada, enciende las luces de emergencia y sal por la puerta derecha. Nunca instales el triángulo en la calzada ni intentes reparar: pide ayuda desde un teléfono SOS o tu celular.' },
        { t: 'tip', x: 'La monotonía de la autopista cansa y adormece: ventila bien el vehículo y, apenas sientas sueño o cansancio, abandona la vía y descansa en un lugar seguro.' },
        { t: 'p', x: 'Circular por un túnel exige precauciones extras. Entra con combustible suficiente y enciende las luces con anticipación, aunque el túnel esté bien iluminado, para que quienes vienen detrás no confundan tus luces traseras con las de freno. Quítate las gafas de sol, cierra las ventanas, activa la ventilación y pon atención a las señales de mensaje variable.' },
        { t: 'list', x: [
          'Ante un atochamiento, enciende de inmediato las luces de emergencia y mantén distancia con el vehículo de adelante',
          'Si estás detenido por un buen rato, apaga el motor',
          'Si tu vehículo sufre un desperfecto, permanece dentro con el cinturón puesto o acércate a una zona habilitada para emergencias',
          'Pide ayuda desde un teléfono SOS: los celulares no indican desde dónde llamas',
          'En caso de incendio, abandona el vehículo y usa el extintor propio o uno disponible en el túnel'
        ] },
        { t: 'tip', x: 'Ten cuidado con los charcos por goteo o filtraciones dentro del túnel: mojan la calzada y la hacen deslizante.' }
      ]
    },
    {
      title: 'Lluvia y aquaplaning',
      blocks: [
        { t: 'p', x: 'La lluvia hace deslizante la calzada y reduce tu visibilidad, pero el momento más peligroso son las primeras gotas: el agua se mezcla con el polvo y el aceite del asfalto y forma una película muy resbaladiza, sobre todo cuando llueve tras un largo período seco. Disminuye la velocidad ante las primeras señales de agua en el camino.' },
        { t: 'lead', x: 'Con la calzada mojada, planifica cada frenada como si la pista estuviera engrasada.' },
        { t: 'list', x: [
          'Frena con suavidad, progresivamente y con pedaladas cortas; si el vehículo comienza a patinar, suelta el freno por completo',
          'Comprueba los frenos pisando el pedal suave y repetidamente: mojados pierden eficacia',
          'Aumenta tu distancia con el vehículo de adelante',
          'Reduce la velocidad ante curvas, capas de agua, charcos y hojas caídas',
          'Mantén limpios parabrisas, espejos y luces, y circula siempre con las luces encendidas'
        ] },
        { t: 'fact', x: 'Con lluvia, tu distancia de frenado será a lo menos el doble que en condiciones ideales, por la menor adherencia de los neumáticos sobre la calzada mojada.', stat: '2x', note: 'distancia de frenado en calzada mojada' },
        { t: 'p', x: 'Cuando la lluvia es intensa, sobre la calzada se forma una capa de agua que puede superar lo que los surcos de tus neumáticos logran desalojar: el vehículo se desliza, planea y deja de obedecer a la dirección y a los frenos. Es el aquaplaning. Para evitarlo, el mejor consejo es moderar la velocidad, de modo que los neumáticos puedan desalojar el agua y pisar la calzada.' },
        { t: 'tip', x: 'En pleno aquaplaning no frenes ni gires bruscamente: suelta el acelerador y mantén firme el volante hasta sentir que las ruedas vuelven a agarrar la calzada.' }
      ]
    },
    {
      title: 'Nieve y hielo',
      blocks: [
        { t: 'p', x: 'Con nieve se reduce la adherencia de los neumáticos y la visibilidad. Los primeros copos son tan traicioneros como las primeras gotas de lluvia: al mezclarse con polvo y aceite forman un barrillo muy deslizante, y la nieve congelada o apretada se comporta como hielo.' },
        { t: 'list', x: [
          'Conduce lento y con suavidad, sin movimientos bruscos de dirección ni cambios de marcha repentinos',
          'Usa cadenas al menos en las ruedas motrices',
          'Sigue las huellas de otros vehículos y retira la nieve acumulada en los tapabarros',
          'Sube las pendientes despacio y a velocidad sostenida; baja en marcha baja y con freno motor',
          'Entra a las curvas a una velocidad que no te obligue a frenar dentro de ellas'
        ] },
        { t: 'fact', x: 'En una calzada helada, la distancia de frenado puede aumentar hasta diez veces por encima de lo normal. Por eso se circula a mayor distancia del vehículo de adelante y se reduce la velocidad soltando el acelerador, evitando frenar.', stat: '10x', note: 'aumento de la distancia de frenado sobre hielo' },
        { t: 'tip', x: 'Si notas la dirección excesivamente liviana, como si flotara, puede haber hielo en la calzada. Compruébalo frenando suave mientras conduces lento, y desconfía de puentes y zonas con sombra: se congelan primero.' }
      ]
    },
    {
      title: 'Niebla y viento fuerte',
      blocks: [
        { t: 'lead', x: 'Con niebla y viento la regla es una sola: menos velocidad y más margen.' },
        { t: 'p', x: 'La niebla reduce la visibilidad y, al humedecer el pavimento, también la adherencia. La calma es tu mejor herramienta: no te empeñes en ver más de lo que realmente puedes ver, y adapta la velocidad para poder detenerte siempre dentro de la zona que alcanzas a distinguir.' },
        { t: 'list', x: [
          'Mantén encendidas las luces bajas: se proyectan hacia el suelo y se ven más y mejor',
          'No uses luces altas: las gotitas en suspensión reflejan la luz como un espejo y te encandilan',
          'Enciende los focos neblineros junto con las bajas, y las luces de niebla traseras solo con niebla espesa',
          'Aumenta la distancia con el vehículo de adelante y no adelantes si la visibilidad es escasa',
          'Guíate por las líneas de demarcación del pavimento'
        ] },
        { t: 'p', x: 'El viento fuerte, sobre todo el que sopla de lado en caminos de montaña, puede provocar la salida del camino o el volcamiento del vehículo. Reduce la velocidad —a mayor fuerza del viento, marcha más baja—, sujeta el volante con firmeza y corrige la trayectoria girando contra el viento. Las ráfagas agravan el problema: máxima atención.' },
        { t: 'tip', x: 'Al adelantar a un ciclista o motociclista con viento, deja una distancia lateral segura: una ráfaga puede desviar su trayectoria.' }
      ]
    }
  ],
  questions: [
    { q: '¿Desde cuándo es obligatorio circular con las luces encendidas?', options: ['Desde media hora después de la puesta de sol hasta media hora antes de su salida', 'Solo cuando la oscuridad es total', 'Desde las 21:00 horas en adelante', 'Únicamente en caminos rurales'], correct: 0, why: 'En la vida real: la ley fija un margen de media hora alrededor del atardecer y del amanecer porque es la transición en que más cuesta ver y ser visto. Quien espera a la oscuridad total circula un largo rato siendo casi invisible.' },
    { q: 'De noche en una vía urbana iluminada, ¿qué luces debes usar?', options: ['Las luces bajas', 'Las luces altas', 'Las luces de estacionamiento', 'Los focos neblineros'], correct: 0, why: 'En la vida real: dentro de la ciudad, las luces altas encandilan a peatones y a quienes vienen de frente, y las de estacionamiento no sirven para circular. Las bajas iluminan sin cegar y te hacen visible.' },
    { q: 'En un camino rural de noche te cruzas con un bus en sentido contrario. ¿Qué haces?', options: ['Cambio a luces bajas con más anticipación, porque quien conduce el bus va sentado más alto', 'Mantengo las luces altas para ver mejor la berma', 'Enciendo las luces de estacionamiento', 'Apago las luces un momento para no cegar'], correct: 0, why: 'En la vida real: quien conduce un bus o camión va a mayor altura y queda expuesto al encandilamiento antes que el de un automóvil. Bajar las luces con anticipación es lo único que protege la visión de ambos en el cruce.' },
    { q: 'Sientes que el volante "flota" y el auto no responde: estás en pleno aquaplaning. ¿Qué haces?', options: ['Suelto el acelerador y mantengo firme el volante, sin frenar ni girar bruscamente', 'Freno a fondo para recuperar el control cuanto antes', 'Giro bruscamente hacia la berma para salir del agua', 'Acelero para atravesar la capa de agua más rápido'], correct: 0, why: 'En la vida real: sobre la película de agua las ruedas no tocan la calzada, por eso frenar o girar brusco solo provoca el derrape. Soltar el acelerador deja que los neumáticos desalojen el agua y recuperen el agarre.' },
    { q: 'Con la calzada mojada, tu distancia de frenado será...', options: ['La misma de siempre', 'Al menos el doble que en condiciones ideales', 'La mitad de lo normal', 'Diez veces mayor'], correct: 1, why: 'En la vida real: la calzada mojada reduce la adherencia y por eso el libro exige al menos duplicar la distancia de frenado. Quien conserva la distancia de siempre llega al impacto antes de poder detenerse.' },
    { q: 'Con Licencia Clase B puedes conducir con remolque si...', options: ['El remolque no excede la tara del vehículo y el peso total no supera los 3.500 kg', 'El remolque pesa hasta 5.000 kg', 'Solo si el remolque no tiene frenos', 'Cualquier remolque, siempre que sea de un solo eje'], correct: 0, why: 'En la vida real: la Clase B autoriza remolques ligeros con esos dos límites. Un remolque más pesado que la tara del auto manda al vehículo, y sobre las 3,5 toneladas se requiere otra licencia.' },
    { q: 'En un camino de montaña, una ráfaga de viento lateral empuja tu vehículo hacia la berma. ¿Qué haces?', options: ['Reduce la velocidad y usa una marcha baja, sujetando firme el volante y girando suavemente contra el viento', 'Acelero para atravesar la ráfaga antes de que me saque del camino', 'Freno a fondo para no salir de la calzada', 'Suelto el volante para que el auto se enderece solo'], correct: 0, why: 'En la vida real: a mayor fuerza del viento, menor debe ser la velocidad y más baja la marcha. Frenar a fondo o acelerar le quita estabilidad al vehículo justo cuando más la necesita; la clave es sujetar firme el volante y corregir con suavidad contra el viento.' },
    { q: 'Con niebla espesa, ¿qué luces conviene usar?', options: ['Las luces altas, para ver más lejos', 'Las luces bajas y, si el vehículo los tiene, los focos neblineros', 'Las luces de estacionamiento', 'Ninguna, para no encandilar'], correct: 1, why: 'En la vida real: las luces altas rebotan en las gotitas de la niebla como un espejo y te dejan ciego; las bajas se proyectan hacia el suelo y se ven más y mejor. Los neblineros suman visibilidad sin encandilar.' }
  ]
};
