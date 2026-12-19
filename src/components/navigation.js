// components/navigation.js
// One list, three consumers: the drawer, the desktop sidebar and the phone's
// bottom bar. Keeping the routes in a single place is what stops the three
// navigations from disagreeing about where a section lives.
export const MAIN_NAV = [
    { icon: 'home', label: 'Inicio', route: '/home' },
    { icon: 'menu_book', label: 'Libro', route: '/libro' },
    { icon: 'sports_esports', label: 'Jugar', route: '/jugar' },
    { icon: 'traffic', label: 'Señales', route: '/senales' },
    { icon: 'insights', label: 'Progreso', route: '/progreso' }
];

export const MORE_NAV = [
    { icon: 'psychology', label: 'Casos reales', route: '/casos' },
    { icon: 'translate', label: 'Glosario', route: '/glosario' },
    { icon: 'badge', label: 'Tu licencia', route: '/proceso' },
    { icon: 'palette', label: 'Preferencias', route: '/preferencias' }
];
