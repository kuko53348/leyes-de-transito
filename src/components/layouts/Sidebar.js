// components/layouts/Sidebar.js
// The desktop answer to the phone's drawer: the same items, always visible, so a
// wide window never hides navigation behind a hamburger.
import { Container, Column, DrawerItem, Text, colors } from 'flet-box';
import { MAIN_NAV, MORE_NAV } from '../navigation.js';
import { BrandHeader } from './DrawerMenu.js';

const NavItem = (item) =>
    DrawerItem({
        icon: item.icon,
        label: item.label,
        route: item.route,
        closeOnPress: false,
        selectedColor: colors.primary,
        unselectedColor: colors.text
    });

export const Sidebar = () =>
    Container({
        width: '100%',
        height: '100%',
        overflow: 'auto',
        bgColor: colors.surface,
        borderRight: '1px solid ' + colors.border,
        children: [
            BrandHeader(),
            Column({
                width: '100%',
                paddingTop: 8,
                children: MAIN_NAV.map(NavItem)
            }),
            Container({
                width: '100%',
                paddingLeft: 24,
        paddingRight: 24,
                paddingTop: 16,
                paddingBottom: 4,
                bgColor: colors.surface,
                child: Text({ text: 'EXPLORAR', size: 12, weight: 600, color: colors.textSecondary })
            }),
            Column({
                width: '100%',
                children: MORE_NAV.map(NavItem)
            })
        ]
    });

export default Sidebar;
