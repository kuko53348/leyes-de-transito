// components/layouts/DrawerMenu.js
import { Drawer, DrawerItem, Container, Column, Row, Text, Icon, colors } from 'flet-box';
import { MAIN_NAV, MORE_NAV } from '../navigation.js';

export const BrandHeader = () =>
    Row({
        width: '100%',
        gap: 12,
        alignItems: 'center',
        padding: 16,
        backgroundColor: colors.surface,
        borderBottom: '1px solid ' + colors.border,
        children: [
            Container({
                width: 40,
                height: 40,
                borderRadius: 12,
                bgColor: colors.primary,
                justifyContent: 'center',
                alignItems: 'center',
                flexShrink: 0,
                child: Icon({ name: 'directions_car', size: 24, color: colors.onPrimary })
            }),
            Column({
                flex: 1,
                children: [
                    Text({ text: 'Leyes de Tránsito', size: 18, weight: 'bold', color: colors.text }),
                    Text({ text: 'Licencia Clase B', size: 12, color: colors.textSecondary })
                ]
            })
        ]
    });

const SectionLabel = ({ text }) =>
    Container({
        width: '100%',
        paddingLeft: 24,
        paddingRight: 24,
        paddingTop: 16,
        paddingBottom: 4,
        bgColor: colors.surface,
        child: Text({ text, size: 12, weight: 600, color: colors.textSecondary })
    });

export const DrawerMenu = () => {
    return Drawer({
        header: BrandHeader(),
        body: [
            SectionLabel({ text: 'APRENDER' }),
            ...MAIN_NAV.map((item) =>
                DrawerItem({
                    icon: item.icon,
                    label: item.label,
                    route: item.route,
                    selectedColor: colors.primary,
                    unselectedColor: colors.text
                })
            ),
            SectionLabel({ text: 'EXPLORAR' }),
            ...MORE_NAV.map((item) =>
                DrawerItem({
                    icon: item.icon,
                    label: item.label,
                    route: item.route,
                    selectedColor: colors.primary,
                    unselectedColor: colors.text
                })
            )
        ],
        footer: Container({
            width: '100%',
            padding: 16,
            bgColor: colors.surface,
            borderTop: '1px solid ' + colors.border,
            child: Text({
                text: 'Basado en el libro de CONASET 2026',
                size: 12,
                color: colors.textSecondary
            })
        })
    });
};

export default DrawerMenu;
