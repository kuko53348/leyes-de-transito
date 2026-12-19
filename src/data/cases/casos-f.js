// src/data/cases/casos-f.js
// Caso práctico — Informaciones importantes: qué hacer en un siniestro (CONASET 2026)

export const casosF = [
  {
    id: 'caso-siniestro',
    chapter: 'cap9',
    image: 'assets/cases/caso-siniestro.webp',
    title: 'Los primeros tres minutos',
    tagline: 'Una moto en el suelo, un casco puesto y la tentación de hacer lo que parece obvio.',
    story: [
      'Eran las siete de la tarde y todavía había luz cuando la Valentina vio la moto en el suelo, a un costado de la avenida. El motorista estaba tirado boca arriba, consciente, con el casco puesto y una pierna en una posición que no parecía normal. Nadie más se había detenido.',
      'La Valentina estacionó con las luces de emergencia, llamó al 131 y explicó la dirección exacta. Un vecino se acercó corriendo y quiso sacarle el casco al motorista "para que respirara mejor". Otro quiso ayudarlo a sentarse contra el bandejón. La Valentina los detuvo: nadie lo movía hasta que llegara la ambulancia.',
      'Mientras esperaban, cubrió al motorista con una manta del auto, le habló con calma y le pidió que no intentara incorporarse. La ambulancia llegó en ocho minutos. Después supo que el motorista tenía una fractura cervical: moverlo o quitarle el casco habría podido dejarlo paralítico.'
    ],
    decision: '¿Cuál fue la decisión correcta de la Valentina?',
    options: [
      'Asegurar el lugar, llamar a la ambulancia y no mover a la víctima ni quitarle el casco',
      'Ayudar al motorista a sentarse para que respirara mejor',
      'Quitarle el casco para revisar si tenía heridas en la cabeza',
      'Llevarlo en su auto al hospital más cercano para ganar tiempo'
    ],
    correct: 0,
    why: 'En la vida real: mover a una persona lesionada o retirarle el casco puede agravar una lesión de columna y dejarla sin movilidad para siempre. La conducta correcta es avisar del peligro, llamar al 131 y esperar al equipo de salud, a menos que exista un peligro inminente como un incendio.',
    lesson: 'En un siniestro hay un orden que salva vidas: detenerse, avisar del peligro, llamar a SAMU (131), Bomberos (132) y Carabineros (133), y no mover a la víctima salvo peligro inminente. A una persona lesionada no se le da comida ni bebida, y a un motociclista o ciclista nunca se le quita el casco. La ayuda que parece obvia —sentarla, quitarle el casco, llevarla al hospital— es la que más daño puede hacer.',
    rule: 'Informaciones importantes: conducta en caso de siniestro y primeros auxilios XABCDE (CONASET 2026, págs. 136-138).'
  }
];
