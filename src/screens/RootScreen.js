// screens/RootScreen.js
// The welcome. A full-bleed photograph of the road, one sentence and one button:
// the root is a stage, not a menu, so the whole screen is the commercial hook and
// the ask sits at the bottom where the thumb already is.
import { Column, Row, Text, Button, Image, Stack, Container, colors, goTo } from 'flet-box';
import { useWide, Pill } from '../components/ui.js';

// The photograph is bright at the horizon and bright on the road, so the scrim is
// one vertical ramp instead of a plate: dark at the top for the brand, nearly
// clear across the middle so the city shows, and almost black behind the ask.
const SCRIM =
    'linear-gradient(to bottom, rgba(0,0,0,0.62) 0%, rgba(0,0,0,0.12) 28%, rgba(0,0,0,0.34) 60%, rgba(0,0,0,0.94) 100%)';

const BrandRow = () =>
    Row({
        width: '100%',
        gap: 12,
        alignItems: 'center',
        children: [
            Image({
                src: 'assets/logo.png',
                alt: 'Logo de Leyes de Tránsito: un auto en la carretera',
                width: 40,
                height: 40,
                circular: true
            }),
            Text({ text: 'Leyes de Tránsito', size: 18, weight: 'bold', color: colors.onPhoto, flex: 1 }),
            Pill({
                label: 'Clase B',
                bgColor: colors.overlay,
                borderColor: colors.glassBorder,
                textColor: colors.onPhoto
            })
        ]
    });

const Hook = ({ wide }) =>
    Column({
        gap: 16,
        width: '100%',
        maxWidth: wide ? 640 : undefined,
        children: [
            Text({
                text: 'LICENCIA DE CONDUCIR · CHILE',
                size: 12,
                weight: 600,
                letterSpacing: 1.6,
                color: colors.onPhoto
            }),
            Text({
                text: 'La licencia, sin miedo al examen.',
                size: wide ? 48 : 32,
                weight: 'bold',
                color: colors.onPhoto,
                lineHeight: 1.05
            }),
            Text({
                text: 'El libro de CONASET 2026 convertido en nueve capítulos, un juego de señales y un simulacro que te dice si estás listo.',
                size: wide ? 18 : 16,
                color: colors.onPhoto,
                lineHeight: 1.5
            }),
            Button({
                text: 'Empezar ahora',
                iconRight: 'arrow_forward',
                size: 'large',
                height: 48,
                borderRadius: 999,
                bgColor: colors.primary,
                color: colors.onPrimary,
                fullWidth: !wide,
                onPress: () => goTo('/home')
            })
        ]
    });

export const RootScreen = () => {
    const wide = useWide();

    return Stack({
        position: 'stack',
        width: '100%',
        height: '100%',
        children: [
            Image({
                src: 'assets/hero.webp',
                alt: 'Conductor sonriendo camino a Santiago al atardecer, con la cordillera de fondo',
                fit: 'cover',
                width: '100%',
                height: '100%'
            }),
            // The scrim is painted over the photo, never as a mask: a mask makes
            // the photo itself transparent, and the wallpaper behind it shows
            // through as symbols on top of the driver.
            Container({ width: '100%', height: '100%', bgImage: SCRIM }),
            Column({
                width: '100%',
                height: '100%',
                justifyContent: 'space-between',
                padding: wide ? 40 : 24,
                children: [
                    Column({ width: '100%', maxWidth: 1120, margin: '0 auto', children: [BrandRow()] }),
                    Column({ width: '100%', maxWidth: 1120, margin: '0 auto', children: [Hook({ wide })] })
                ]
            })
        ]
    });
};

export default RootScreen;
