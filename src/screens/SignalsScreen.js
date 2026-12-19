// screens/SignalsScreen.js
// The wall of signs, grouped by family. Every tile shows the same illustrated
// plate the exam uses — no drift between learning and testing — and the
// mastery dot says which ones are already owned.
import { Column, Row, Text, Card, Container, Icon, Button, colors, goTo } from 'flet-box';
import { Page, PageTitle, useWide, Pill } from '../components/ui.js';
import { SignWidget } from '../components/SignWidget.js';
import { signalFamilies, signals } from '../data/index.js';
import { useProgress, signsStats } from '../services/progress.js';

const FAMILY_TONES = {
    red: colors.signRed,
    yellow: colors.signYellow,
    blue: colors.signBlue,
    orange: colors.signOrange
};

const SignTile = ({ sign, mastered, seen, flexBasis }) => (
    Card({
        onPress: () => goTo(`/senales/${sign.id}`),
        cursor: 'pointer',
        bgColor: colors.card,
        elevation: 0,
        padding: 12,
        borderRadius: 16,
        flexBasis,
        flexGrow: 1,
        children: [
            Column({
                gap: 8,
                alignItems: 'center',
                width: '100%',
                children: [
                    SignWidget({ sign, size: 64 }),
                    Text({
                        text: sign.name,
                        size: 12,
                        color: colors.text,
                        align: 'center',
                        lineHeight: 1.3
                    }),
                    mastered
                        ? Icon({ name: 'check_circle', size: 16, color: colors.successStrong })
                        : seen
                          ? Container({ width: 8, height: 8, borderRadius: 999, bgColor: colors.warningStrong })
                          : Container({ width: 8, height: 8, borderRadius: 999, bgColor: colors.border })
                ]
            })
        ]
    })
);

export const SignalsScreen = () => {
    const isWide = useWide();
    const progress = useProgress();
    const stats = signsStats();
    const tileBasis = isWide ? 'calc(16.666% - 14px)' : 'calc(33.333% - 8px)';

    return Page({
        gap: isWide ? 24 : 16,
        wide: true,
        children: [
            PageTitle({
                title: 'Señales de tránsito',
                subtitle:
                    'Las cuatro familias y sus 187 placas, dibujadas tal como las verás en la calle. La meta es dominarlas: tres aciertos seguidos convierten una señal en tuya.'
            }),
            Card({
                onPress: () => goTo('/practicar'),
                cursor: 'pointer',
                bgColor: colors.primaryBg,
                borderColor: colors.primaryBg,
                elevation: 0,
                padding: 16,
                borderRadius: 16,
                children: [
                    Row({
                        gap: 12,
                        alignItems: 'center',
                        width: '100%',
                        wrap: true,
                        children: [
                            Icon({ name: 'bolt', size: 24, color: colors.primary }),
                            Column({
                                flex: 1,
                                minWidth: 200,
                                gap: 4,
                                children: [
                                    Text({ text: 'Modo práctica', size: 16, weight: 600, color: colors.text }),
                                    Text({
                                        text: `${stats.mastered} dominadas · ${stats.correct} aciertos · racha y XP por cada señal.`,
                                        size: 14,
                                        color: colors.textSecondary,
                                        lineHeight: 1.4
                                    })
                                ]
                            }),
                            Button({
                                text: 'Practicar',
                                bgColor: colors.primary,
                                color: colors.onPrimary,
                                onPress: () => goTo('/practicar')
                            })
                        ]
                    })
                ]
            }),
            ...signalFamilies.map((family) => {
                const familySigns = signals.filter((sign) => sign.family === family.id);
                const mastered = familySigns.filter((sign) => (progress.signs[sign.id]?.correct || 0) >= 3).length;
                return Column({
                    gap: 12,
                    width: '100%',
                    children: [
                        Row({
                            gap: 12,
                            alignItems: 'center',
                            width: '100%',
                            children: [
                                Container({
                                    width: 40,
                                    height: 40,
                                    borderRadius: 12,
                                    bgColor: colors.card,
                                    border: '1px solid ' + colors.border,
                                    justifyContent: 'center',
                                    alignItems: 'center',
                                    child: Icon({ name: family.icon, size: 24, color: FAMILY_TONES[family.tone] })
                                }),
                                Column({
                                    flex: 1,
                                    gap: 4,
                                    children: [
                                        Text({ text: family.name, size: 18, weight: 600, color: colors.text }),
                                        Text({ text: family.summary, size: 12, color: colors.textSecondary, lineHeight: 1.4 })
                                    ]
                                }),
                                Pill({ label: `${mastered}/${familySigns.length}`, bgColor: colors.card })
                            ]
                        }),
                        Row({
                            gap: isWide ? 16 : 12,
                            wrap: true,
                            width: '100%',
                            children: familySigns.map((sign) => {
                                const entry = progress.signs[sign.id];
                                return SignTile({
                                    sign,
                                    mastered: (entry?.correct || 0) >= 3,
                                    seen: Boolean(entry),
                                    flexBasis: tileBasis
                                });
                            })
                        })
                    ]
                });
            })
        ]
    });
};

export default SignalsScreen;
