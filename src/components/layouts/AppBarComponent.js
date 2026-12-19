// components/layouts/AppBarComponent.js
import { AppBar, Icon, Tooltip, colors, getCurrentPath, getTheme, openDrawer, toggleTheme } from 'flet-box';
import { getProgress, levelFor } from '../../services/progress.js';
import { getChapter } from '../../data/index.js';
import { useWide, Pill } from '../ui.js';

const TITLES = {
    '/home': 'Leyes de Tránsito',
    '/libro': 'El libro',
    '/casos': 'Casos reales',
    '/senales': 'Señales de tránsito',
    '/practicar': 'Practicar señales',
    '/jugar': 'Jugar',
    '/progreso': 'Mi progreso',
    '/glosario': 'Glosario',
    '/proceso': 'Tu licencia',
    '/preferencias': 'Preferencias'
};

const titleFor = (path) => {
    if (TITLES[path]) return TITLES[path];
    const parts = path.split('/').filter(Boolean);
    if (parts[0] === 'libro' && parts[1]) {
        const chapter = getChapter(parts[1]);
        return chapter ? `Capítulo ${chapter.number}` : 'Capítulo';
    }
    if (parts[0] === 'casos') return 'Caso real';
    if (parts[0] === 'senales') return 'Señal';
    if (parts[0] === 'jugar') return parts[1] === 'examen' ? 'Simulacro' : 'Ronda';
    return 'Leyes de Tránsito';
};

// Top-level sections answer to home; a detail screen answers to its section.
const parentFor = (path) => {
    const parts = path.split('/').filter(Boolean);
    if (parts.length === 0) return '/home';
    return parts.length === 1 ? '/home' : `/${parts[0]}`;
};

const iconButton = ({ name, label, onPress }) =>
    Tooltip({
        text: label,
        position: 'bottom',
        child: Icon({
            name,
            size: 24,
            height: 40,
            width: 40,
            color: colors.text,
            cursor: 'pointer',
            'aria-label': label,
            onclick: onPress
        })
    });

// The bar is neutral and the same on every screen: a coloured strip that changes
// per route competes with the one action the route is asking for.
export const AppBarComponent = () => {
    const isMobile = !useWide();
    const path = getCurrentPath();
    const isHome = path === '/home' || path === '/' || path === '';
    const progress = getProgress();
    const level = levelFor(progress.xp);
    const isDark = getTheme() === 'dark';

    const actions = [];
    if (!isMobile) {
        actions.push(
            Pill({
                icon: level.icon,
                label: `Nivel ${level.index} · ${progress.xp} XP`,
                bgColor: colors.primaryBg,
                borderColor: colors.primaryBg,
                textColor: colors.text,
                iconColor: colors.primary
            })
        );
    }
    if (progress.streak.count > 0) {
        actions.push(
            Pill({
                icon: 'local_fire_department',
                label: String(progress.streak.count),
                iconColor: colors.warningStrong
            })
        );
    }
    actions.push(
        iconButton({
            name: isDark ? 'light_mode' : 'dark_mode',
            label: isDark ? 'Cambiar a tema claro' : 'Cambiar a tema oscuro',
            onPress: () => toggleTheme()
        })
    );

    return AppBar({
        title: titleFor(path),
        backgroundColor: colors.surface,
        titleColor: colors.text,
        iconColor: colors.text,
        centerTitle: false,
        showBackButton: !isHome,
        backButtonRoute: isHome ? null : parentFor(path),
        leading: isMobile && isHome
            ? iconButton({ name: 'menu', label: 'Abrir el menú', onPress: () => openDrawer() })
            : null,
        actions,
        paddingLeft: isMobile ? 4 : 8,
        paddingRight: 8,
        elevation: 1
    });
};

export default AppBarComponent;
