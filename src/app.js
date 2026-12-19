// app.js - El Conductor: la licencia Clase B, sin miedo al examen.
// El root es la bienvenida comercial y no lleva chrome; de /home en adelante
// cada ruta vive dentro del shell (appBar + drawer en móvil, sidebar en
// escritorio, bottomBar en móvil).
import { runApp, Scaffold, colors, useState, atLeast, onBreakpointChange } from 'flet-box';
// Registers this app's design tokens. Without it every screen paints
// with the framework's own palette, and the file that looks like the design
// system is decoration.
import './database/themes.js';
import { backgroundPattern } from './database/backgrounds.js';
import { touchDaily } from './services/progress.js';
import { AppBarComponent } from './components/layouts/AppBarComponent.js';
import { DrawerMenu } from './components/layouts/DrawerMenu.js';
import { Sidebar } from './components/layouts/Sidebar.js';
import { BottomNav } from './components/layouts/BottomNav.js';
import {
    RootScreen,
    HomeScreen,
    BookScreen,
    ChapterScreen,
    CasesScreen,
    CaseScreen,
    SignalsScreen,
    SignalDetailScreen,
    PracticeScreen,
    PlayScreen,
    GameScreen,
    ProgressScreen,
    GlossaryScreen,
    ProcessScreen,
    PreferencesScreen
} from './screens/index.js';

// The welcome screen is a stage, not a page of the app: no appBar, no bars.
const routes = {
    '/': { body: RootScreen, appBar: false, bottomBar: false, leftNavBar: false },
    '/home': HomeScreen,
    '/libro': BookScreen,
    '/libro/:id': ChapterScreen,
    '/casos': CasesScreen,
    '/casos/:id': CaseScreen,
    '/senales': SignalsScreen,
    '/senales/:id': SignalDetailScreen,
    '/practicar': PracticeScreen,
    '/jugar': PlayScreen,
    '/jugar/:mode': GameScreen,
    '/progreso': ProgressScreen,
    '/glosario': GlossaryScreen,
    '/proceso': ProcessScreen,
    '/preferencias': PreferencesScreen
};

// The shell has to know whether it is on a phone. Key-based state keeps the
// answer across re-renders; the subscription is registered once, at module
// scope, and only fires when the viewport crosses a breakpoint, not on every
// pixel of a resize.
const [isWide, setIsWide] = useState('isWide', atLeast('md'));
onBreakpointChange(() => setIsWide(atLeast('md')));

// First launch of the day counts the streak; the rest of the app only reads it.
touchDaily();

const MyApp = () => {
    const wide = isWide.valueOf() === true;
    return Scaffold({
        routes,
        // Functions, not elements: Scaffold re-runs a bar on every route change,
        // which is how the title and the back button learn where the reader is.
        appBar: () => AppBarComponent(),
        drawer: wide ? null : DrawerMenu(),
        bottomBar: wide ? false : () => BottomNav(),
        leftNavBar: wide ? () => Sidebar() : false,
        leftNavBarWidth: 256,
        closeDrawerOnNavigate: true,
        backgroundColor: colors.background,
        // The wallpaper behind every screen, stretched to cover the viewport.
        bgImage: backgroundPattern(),
        bgRepeat: 'no-repeat',
        bgSize: 'cover',
        bgPosition: 'center'
    });
};

runApp(MyApp, 'root');
