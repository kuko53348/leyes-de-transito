// components/layouts/BottomNav.js
import { BottomBar, colors } from 'flet-box';
import { MAIN_NAV } from '../navigation.js';

export const BottomNav = () =>
    BottomBar({
        items: MAIN_NAV.map((item) => ({
            icon: item.icon,
            label: item.label,
            route: item.route
        })),
        useRouter: true,
        height: 64,
        iconSize: 24,
        showLabels: true,
        backgroundColor: colors.surface,
        selectedColor: colors.primary,
        unselectedColor: colors.textSecondary,
        borderTop: '1px solid ' + colors.border,
        shadow: false,
        elevation: 0
    });

export default BottomNav;
