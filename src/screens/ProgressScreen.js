// screens/ProgressScreen.js
// The mirror of everything the reader has done: level and XP, the streak, the
// achievements, and per-chapter and per-family mastery. It reads the same
// progress service as the rest of the app, so it can only tell the true story.
import { Container, Column, Row, Text, Icon, colors } from 'flet-box';
import { Page, PageTitle, ProgressRow, Pill, useWide } from '../components/ui.js';
import { chapters, signalFamilies, signals } from '../data/index.js';
import { useProgress, levelFor, levelProgress, ACHIEVEMENTS, chapterSummary, signsStats } from '../services/progress.js';

const AchievementCard = ({ achievement, unlocked, date }) => (
    Container({
        width: '100%',
        padding: 12,
        borderRadius: 12,
        border: '1px solid ' + (unlocked ? colors.border : colors.divider),
        bgColor: unlocked ? colors.card : colors.surface,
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
                        bgColor: unlocked ? colors.primaryBg : colors.surface,
                        justifyContent: 'center',
                        alignItems: 'center',
                        flexShrink: 0,
                        child: Icon({
                            name: achievement.icon,
                            size: 24,
                            color: unlocked ? colors.primary : colors.textDisabled
                        })
                    }),
                    Column({
                        flex: 1,
                        gap: 4,
                        children: [
                            Text({
                                text: achievement.title,
                                size: 14,
                                weight: 600,
                                color: unlocked ? colors.text : colors.textDisabled
                            }),
                            Text({
                                text: unlocked && date ? `Desbloqueado el ${date}` : achievement.detail,
                                size: 12,
                                color: colors.textSecondary,
                                lineHeight: 1.4
                            })
                        ]
                    }),
                    unlocked
                        ? Icon({ name: 'check_circle', size: 24, color: colors.successStrong })
                        : Icon({ name: 'lock', size: 24, color: colors.textDisabled })
                ]
            })
        ]
    })
);

export const ProgressScreen = () => {
    const isWide = useWide();
    const progress = useProgress();
    const level = levelFor(progress.xp);
    const pct = levelProgress(progress.xp);
    const summary = chapterSummary();
    const stats = signsStats();
    const totalAnswered = progress.games.answered;
    const accuracy = totalAnswered > 0 ? Math.round((progress.games.correct / totalAnswered) * 100) : 0;
    const examCount = progress.exams.length;
    const passedCount = progress.exams.filter((exam) => exam.passed).length;

    return Page({
        gap: isWide ? 24 : 16,
        wide: true,
        children: [
            PageTitle({
                title: 'Mi progreso',
                subtitle: 'Cada acierto, cada racha y cada señal dominada suma aquí. El nivel no es un adorno: es cuánto te falta para llegar listo.'
            }),
            Container({
                width: '100%',
                padding: 16,
                borderRadius: 16,
                border: '1px solid ' + colors.border,
                bgColor: colors.card,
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
                                        width: 48,
                                        height: 48,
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
                                            Text({ text: `Nivel ${level.index} · ${level.name}`, size: 18, weight: 600, color: colors.text }),
                                            Text({
                                                text: level.next
                                                    ? `${progress.xp} XP · ${level.next.min - progress.xp} XP para el nivel ${level.index + 1}`
                                                    : `${progress.xp} XP · nivel máximo alcanzado`,
                                                size: 12,
                                                color: colors.textSecondary
                                            })
                                        ]
                                    }),
                                    Pill({
                                        icon: 'local_fire_department',
                                        label: `Racha ${progress.streak.count}`,
                                        iconColor: colors.warningStrong
                                    })
                                ]
                            }),
                            ProgressRow({ value: pct, max: 100 }),
                            Row({
                                gap: 24,
                                wrap: true,
                                width: '100%',
                                children: [
                                    Text({ text: `${accuracy}% de aciertos`, size: 12, color: colors.textSecondary }),
                                    Text({ text: `Racha récord: ${progress.games.bestCombo}`, size: 12, color: colors.textSecondary }),
                                    Text({ text: `${passedCount}/${examCount} simulacros aprobados`, size: 12, color: colors.textSecondary })
                                ]
                            })
                        ]
                    })
                ]
            }),
            Column({
                gap: 12,
                width: '100%',
                children: [
                    Text({ text: 'Logros', size: 18, weight: 600, color: colors.text }),
                    Row({
                        gap: 12,
                        wrap: true,
                        width: '100%',
                        children: ACHIEVEMENTS.map((achievement) => {
                            const unlocked = Boolean(progress.achievements[achievement.id]);
                            return Column({
                                width: isWide ? 'calc(50% - 6px)' : '100%',
                                children: [
                                    AchievementCard({
                                        achievement,
                                        unlocked,
                                        date: progress.achievements[achievement.id] || null
                                    })
                                ]
                            });
                        })
                    })
                ]
            }),
            Column({
                gap: 12,
                width: '100%',
                children: [
                    Text({ text: 'Capítulos', size: 18, weight: 600, color: colors.text }),
                    ...chapters.map((chapter) => {
                        const entry = progress.chapters[chapter.id];
                        const answered = entry ? Object.keys(entry.answered).length : 0;
                        const total = chapter.questions.length;
                        return Row({
                            gap: 12,
                            alignItems: 'center',
                            width: '100%',
                            padding: 12,
                            borderRadius: 12,
                            border: '1px solid ' + colors.border,
                            bgColor: colors.card,
                            children: [
                                Text({ text: String(chapter.number), size: 18, weight: 'bold', color: colors.primary, width: 32, align: 'center' }),
                                Text({ text: chapter.title, size: 14, weight: 600, color: colors.text, flex: 1, lineHeight: 1.3 }),
                                entry?.done
                                    ? Text({ text: `${entry.score.correct}/${entry.score.total}`, size: 12, color: colors.successStrong })
                                    : Text({ text: `${answered}/${total}`, size: 12, color: colors.textSecondary })
                            ]
                        });
                    })
                ]
            }),
            Column({
                gap: 12,
                width: '100%',
                children: [
                    Text({ text: 'Señales', size: 18, weight: 600, color: colors.text }),
                    ...signalFamilies.map((family) => {
                        const familySigns = signals.filter((sign) => sign.family === family.id);
                        const mastered = familySigns.filter((sign) => (progress.signs[sign.id]?.correct || 0) >= 3).length;
                        return Row({
                            gap: 12,
                            alignItems: 'center',
                            width: '100%',
                            padding: 12,
                            borderRadius: 12,
                            border: '1px solid ' + colors.border,
                            bgColor: colors.card,
                            children: [
                                Text({ text: family.name, size: 14, weight: 600, color: colors.text, flex: 1 }),
                                ProgressRow({ value: mastered, max: familySigns.length, color: colors.successStrong, width: 96 }),
                                Text({ text: `${mastered}/${familySigns.length}`, size: 12, color: colors.textSecondary, width: 48, align: 'right' })
                            ]
                        });
                    })
                ]
            })
        ]
    });
};

export default ProgressScreen;
