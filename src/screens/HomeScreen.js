// screens/HomeScreen.js
// The dashboard. One screen answers "where am I?" (level and streak), "what
// next?" (continue card) and "what is there?" (the four modules) — in that
// order, because the first question is what brings a reader back.
import { Container, Column, Row, Text, Button, Card, Icon, colors, goTo } from 'flet-box';
import { Page, PageTitle, ProgressRow, useWide, Pill } from '../components/ui.js';
import { chapters, signals } from '../data/index.js';
import { useProgress, levelFor, levelProgress, chapterSummary, signsStats, caseSummary, ACHIEVEMENTS } from '../services/progress.js';

const ModuleCard = ({ icon, title, detail, route, flexBasis }) =>
    Container({
        flexBasis,
        flexGrow: 1,
        bgColor: 'transparent',
        child: Card({
            onPress: () => goTo(route),
            cursor: 'pointer',
            bgColor: colors.card,
            elevation: 0,
            padding: 16,
            borderRadius: 16,
            children: [
                Column({
                    gap: 8,
                    width: '100%',
                    children: [
                        Container({
                            width: 40,
                            height: 40,
                            borderRadius: 12,
                            bgColor: colors.primaryBg,
                            justifyContent: 'center',
                            alignItems: 'center',
                            child: Icon({ name: icon, size: 24, color: colors.primary })
                        }),
                        Text({ text: title, size: 16, weight: 600, color: colors.text }),
                        Text({ text: detail, size: 12, color: colors.textSecondary, lineHeight: 1.4 })
                    ]
                })
            ]
        })
    });

const nextChapterId = (progress) => {
    const pending = chapters.find((chapter) => !progress.chapters[chapter.id]?.done);
    return pending ? pending.id : chapters[chapters.length - 1].id;
};

export const HomeScreen = () => {
    const isWide = useWide();
    const progress = useProgress();
    const level = levelFor(progress.xp);
    const pct = levelProgress(progress.xp);
    const book = chapterSummary();
    const signStats = signsStats();
    const casesDone = caseSummary();
    const totalAnswered = progress.games.answered;
    const accuracy = totalAnswered > 0 ? Math.round((progress.games.correct / totalAnswered) * 100) : 0;
    const unlockedCount = Object.keys(progress.achievements).length;

    const targetId = nextChapterId(progress);
    const lastRoute = progress.last?.route || `/libro/${targetId}`;
    const continueChapter = chapters.find((chapter) => chapter.id === targetId) || chapters[0];
    const continueLabel = progress.last?.label || `Capítulo ${continueChapter.number}`;

    const modules = [
        { icon: 'menu_book', title: 'El libro', detail: `${book.done} de ${chapters.length} capítulos`, route: '/libro' },
        { icon: 'sports_esports', title: 'Jugar', detail: `${accuracy}% de aciertos`, route: '/jugar' },
        { icon: 'traffic', title: 'Señales', detail: `${signStats.mastered} de ${signals.length} dominadas`, route: '/senales' },
        { icon: 'psychology', title: 'Casos reales', detail: `${casesDone.solved} de 7 resueltos`, route: '/casos' }
    ];

    const cardGap = 16;
    const cardBasis = isWide ? 'calc(25% - 12px)' : 'calc(50% - 8px)';

    return Page({
        gap: isWide ? 24 : 16,
        wide: true,
        children: [
            PageTitle({
                title: 'Tu camino al volante',
                subtitle:
                    progress.streak.count > 0
                        ? `Llevas ${progress.streak.count} ${progress.streak.count === 1 ? 'día' : 'días'} seguidos aprendiendo. Cada día suma XP extra.`
                        : 'Diez minutos al día alcanzan: lee, juega y llega listo al examen.'
            }),
            Card({
                bgColor: colors.primaryBg,
                borderColor: colors.primaryBg,
                elevation: 0,
                padding: 16,
                borderRadius: 16,
                children: [
                    Column({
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
                                        borderRadius: 999,
                                        bgColor: colors.primary,
                                        justifyContent: 'center',
                                        alignItems: 'center',
                                        child: Icon({ name: level.icon, size: 24, color: colors.onPrimary })
                                    }),
                                    Column({
                                        flex: 1,
                                        gap: 4,
                                        children: [
                                            Text({ text: `Nivel ${level.index} · ${level.name}`, size: 16, weight: 600, color: colors.text }),
                                            Text({
                                                text: level.next ? `${progress.xp} XP · faltan ${level.next.min - progress.xp} para ${level.next.name}` : `${progress.xp} XP · nivel máximo`,
                                                size: 12,
                                                color: colors.textSecondary
                                            })
                                        ]
                                    }),
                                    Pill({ icon: 'local_fire_department', label: String(progress.streak.count), iconColor: colors.warningStrong })
                                ]
                            }),
                            ProgressRow({ value: pct, max: 100 })
                        ]
                    })
                ]
            }),
            Card({
                bgColor: colors.card,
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
                            Container({
                                width: 40,
                                height: 40,
                                borderRadius: 12,
                                bgColor: colors.primaryBg,
                                justifyContent: 'center',
                                alignItems: 'center',
                                child: Icon({ name: 'auto_stories', size: 24, color: colors.primary })
                            }),
                            Column({
                                flex: 1,
                                minWidth: 200,
                                gap: 4,
                                children: [
                                    Text({ text: 'Sigue donde quedaste', size: 12, weight: 600, color: colors.textSecondary }),
                                    Text({ text: continueLabel, size: 16, weight: 600, color: colors.text })
                                ]
                            }),
                            Button({
                                text: 'Continuar',
                                iconRight: 'arrow_forward',
                                bgColor: colors.primary,
                                color: colors.onPrimary,
                                onPress: () => goTo(lastRoute)
                            })
                        ]
                    })
                ]
            }),
            Row({
                width: '100%',
                gap: cardGap,
                wrap: true,
                children: modules.map((module) =>
                    ModuleCard({ ...module, flexBasis: cardBasis })
                )
            }),
            Card({
                bgColor: colors.card,
                elevation: 0,
                padding: 16,
                borderRadius: 16,
                onPress: () => goTo('/jugar/rapida'),
                cursor: 'pointer',
                children: [
                    Row({
                        gap: 12,
                        alignItems: 'center',
                        width: '100%',
                        wrap: true,
                        children: [
                            Icon({ name: 'bolt', size: 24, color: colors.warningStrong }),
                            Column({
                                flex: 1,
                                minWidth: 200,
                                gap: 4,
                                children: [
                                    Text({ text: 'Ronda rápida', size: 16, weight: 600, color: colors.text }),
                                    Text({
                                        text: 'Diez preguntas, tres minutos y un combo por mantener. La forma más rápida de sumar XP.',
                                        size: 14,
                                        color: colors.textSecondary,
                                        lineHeight: 1.4
                                    })
                                ]
                            }),
                            Button({
                                text: 'Jugar',
                                variant: 'outlined',
                                color: colors.primary,
                                onPress: () => goTo('/jugar/rapida')
                            })
                        ]
                    })
                ]
            }),
            Row({
                width: '100%',
                gap: 8,
                alignItems: 'center',
                wrap: true,
                children: [
                    Icon({ name: 'emoji_events', size: 16, color: colors.warningStrong }),
                    Text({
                        text: `${unlockedCount} de ${ACHIEVEMENTS.length} logros desbloqueados`,
                        size: 12,
                        color: colors.textSecondary
                    })
                ]
            })
        ]
    });
};

export default HomeScreen;
