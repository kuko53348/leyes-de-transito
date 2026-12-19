// src/data/proceso.js
// Proceso de obtención de la Licencia de Conducir (CONASET 2026, Anexo 3).
// `steps` es el camino completo; `rules` son las reglas de tiempo que la gente
// descubre tarde, cuando ya perdió un examen.
export const proceso = {
  steps: [
    {
      number: 1,
      title: 'Verifica los requisitos',
      icon: 'fact_check',
      detail: 'Cada clase de licencia tiene sus propios requisitos. La licencia se obtiene en la comuna donde resides, y si haces curso en una escuela de conductores conviene que sea la misma comuna donde tramitarás: ellos facilitan el vehículo para el examen práctico.',
      tip: 'Revisa qué documentos piden para acreditar residencia y escolaridad antes de ir.'
    },
    {
      number: 2,
      title: 'Consulta en tu municipalidad',
      icon: 'apartment',
      detail: 'No todas las municipalidades otorgan licencia. Consulta horarios y modalidad de atención: puede ser por orden de llegada o con hora agendada.',
      tip: 'Descarga el material de estudio gratuito de CONASET mientras esperas.'
    },
    {
      number: 3,
      title: 'Exámenes y entrevista',
      icon: 'fact_check',
      detail: 'En la municipalidad rinden exámenes de capacidad visual, auditiva, de reacción y coordinación, una entrevista médica y los exámenes teórico y práctico. La idoneidad moral se evalúa con informes del Registro Civil y del Registro Nacional de Conductores.',
      tip: 'El resultado de los exámenes se entrega al instante.'
    },
    {
      number: 4,
      title: 'Entrega del documento',
      icon: 'badge',
      detail: 'Aprobado todo, la municipalidad crea la licencia, la firma el Director de Tránsito y te la entrega. Luego tiene 5 días hábiles para informar al Registro Civil e incorporarla al Registro de Conductores.',
      tip: 'La impresión del documento puede tardar uno o dos días.'
    }
  ],
  rules: [
    {
      title: 'Dos oportunidades por examen',
      detail: 'Cada proceso te da dos oportunidades por examen teórico y dos por el práctico. Si repruebas, puedes repetirlo una vez dentro del mismo proceso.'
    },
    {
      title: '25 días hábiles para repetir',
      detail: 'El reexamen teórico y el práctico deben rendirse dentro de 25 días hábiles desde la primera reprobación. Si no concurres o vuelves a reprobar, el proceso termina y la licencia se deniega.'
    },
    {
      title: '30 días y luego 6 meses',
      detail: 'Tras la primera denegación debes esperar 30 días hábiles para iniciar un segundo proceso. Si vuelve a denegarse, cada nuevo intento exige esperar 6 meses desde la denegación anterior.'
    },
    {
      title: 'Prórroga con causa justificada',
      detail: 'Por problemas de salud o trabajo, el municipio puede prorrogar los 25 días hábiles, siempre que lo solicites antes de que el plazo venza.'
    }
  ]
};
