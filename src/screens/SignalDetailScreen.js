// screens/SignalDetailScreen.js
// One sign, close up: the plate, what it orders, the phrase that turns it into
// a street decision, and how the reader is doing with it. The practice button
// carries the family along, so a detour from a detail lands in the right drill.
import { Container, Column, Row, Text, Button, Icon, colors, goTo, useParams } from 'flet-box';
import { Page, useWide, Pill, ProgressRow } from '../components/ui.js';
import { SignWidget } from '../components/SignWidget.js';
import { signals, signalFamilies } from '../data/index.js';
import { useProgress } from '../services/progress.js';

export const SignalDetailScreen = () => {
    const isWide = useWide();
    const { id } = useParams();
    const sign = signals.find((item) => item.id === id);
    const progress = useProgress();

    if (!sign) {
        return Page({
            children: [
                Container({
                    width: '100%',
                    padding: 24,
                    borderRadius: 16,
                    bgColor: colors.card,
                    alignItems: 'center',
                    gap: 16,
                    children: [
                        Text({ text: 'Señal no encontrada', size: 18, weight: 600, color: colors.text }),
                        Button({
                            text: 'Volver a las señales',
                            bgColor: colors.primary,
                            color: colors.onPrimary,
                            onPress: () => goTo('/senales')
                        })
                    ]
                })
            ]
        });
    }

    const family = signalFamilies.find((item) => item.id === sign.family);
    const entry = progress.signs[sign.id] || { seen: 0, correct: 0, wrong: 0 };
    const mastery = Math.min(3, entry.correct);

    return Page({
        gap: isWide ? 24 : 16,
        children: [
            Row({
                gap: isWide ? 24 : 16,
                width: '100%',
                alignItems: 'center',
                wrap: true,
                children: [
                    Container({
                        width: 160,
                        height: 160,
                        borderRadius: 24,
                        bgColor: colors.card,
                        border: '1px solid ' + colors.border,
                        justifyContent: 'center',
                        alignItems: 'center',
                        flexShrink: 0,
                        child: SignWidget({ sign, size: 128 })
                    }),
                    Column({
                        flex: 1,
                        minWidth: 240,
                        gap: 12,
                        children: [
                            Row({
                                gap: 8,
                                wrap: true,
                                width: '100%',
                                children: [
                                    Pill({
                                        label: family ? family.name : '',
                                        bgColor: colors.primaryBg,
                                        borderColor: colors.primaryBg,
                                        textColor: colors.primary
                                    }),
                                    Pill({ label: `Nivel ${sign.level}`, icon: 'school', iconColor: colors.textSecondary })
                                ]
                            }),
                            Text({ text: sign.name, size: isWide ? 32 : 24, weight: 'bold', color: colors.text, lineHeight: 1.2 }),
                            Text({ text: sign.meaning, size: 16, color: colors.text, lineHeight: 1.5 })
                        ]
                    })
                ]
            }),
            Container({
                width: '100%',
                padding: 16,
                borderRadius: 12,
                borderLeft: '4px solid ' + colors.primary,
                bgColor: colors.primaryBg,
                children: [
                    Row({
                        gap: 12,
                        alignItems: 'flex-start',
                        width: '100%',
                        children: [
                            Icon({ name: 'lightbulb', size: 24, color: colors.primary }),
                            Text({ text: sign.key, size: 14, color: colors.text, lineHeight: 1.5, flex: 1 })
                        ]
                    })
                ]
            }),
            Container({
                width: '100%',
                padding: 16,
                borderRadius: 12,
                border: '1px solid ' + colors.border,
                bgColor: colors.card,
                children: [
                    Column({
                        gap: 12,
                        width: '100%',
                        children: [
                            Text({
                                text: entry.seen === 0
                                    ? 'Aún no la practicas'
                                    : `${entry.correct} aciertos · ${entry.wrong} fallas`,
                                size: 14,
                                weight: 600,
                                color: colors.text
                            }),
                            ProgressRow({ value: mastery, max: 3, color: colors.successStrong }),
                            Text({
                                text: 'Tres aciertos la convierten en una señal dominada.',
                                size: 12,
                                color: colors.textSecondary
                            })
                        ]
                    })
                ]
            }),
            Row({
                gap: 12,
                wrap: true,
                width: '100%',
                children: [
                    Button({
                        text: 'Practicar esta familia',
                        iconRight: 'arrow_forward',
                        bgColor: colors.primary,
                        color: colors.onPrimary,
                        onPress: () => goTo(`/practicar?family=${sign.family}`)
                    }),
                    Button({
                        text: 'Ver todas las señales',
                        variant: 'outlined',
                        color: colors.primary,
                        onPress: () => goTo('/senales')
                    })
                ]
            })
        ]
    });
};

export default SignalDetailScreen;
