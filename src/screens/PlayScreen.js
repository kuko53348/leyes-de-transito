// screens/PlayScreen.js
// The game hub: the quick round (the dopamine loop), the mock exam (the goal)
// and the chapter drills (the targeted practice). One filled action per card,
// so the screen never argues with itself about what to tap next.
import { Column, Row, Text, Card, Button, Icon, Container, colors, goTo } from 'flet-box';
import { Page, PageTitle, Pill, useWide } from '../components/ui.js';
import { chapters, questionsFor } from '../data/index.js';
import { useProgress } from '../services/progress.js';

const ModeCard = ({ icon, title, detail, action, onPress, tone = 'soft' }) => (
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
                        bgColor: tone === 'brand' ? colors.primary : colors.primaryBg,
                        justifyContent: 'center',
                        alignItems: 'center',
                        child: Icon({ name: icon, size: 24, color: tone === 'brand' ? colors.onPrimary : colors.primary })
                    }),
                    Column({
                        flex: 1,
                        minWidth: 200,
                        gap: 4,
                        children: [
                            Text({ text: title, size: 16, weight: 600, color: colors.text }),
                            Text({ text: detail, size: 14, color: colors.textSecondary, lineHeight: 1.4 })
                        ]
                    }),
                    Button({
                        text: action,
                        iconRight: 'arrow_forward',
                        bgColor: tone === 'brand' ? colors.primary : undefined,
                        color: tone === 'brand' ? colors.onPrimary : colors.primary,
                        variant: tone === 'brand' ? 'filled' : 'outlined',
                        onPress
                    })
                ]
            })
        ]
    })
);

const ChapterDrill = ({ chapter, best }) => (
    Card({
        onPress: () => goTo(`/jugar/capitulo?cap=${chapter.id}`),
        cursor: 'pointer',
        bgColor: colors.card,
        elevation: 0,
        padding: 16,
        borderRadius: 16,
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
                        bgColor: colors.primaryBg,
                        justifyContent: 'center',
                        alignItems: 'center',
                        flexShrink: 0,
                        child: Text({ text: String(chapter.number), size: 18, weight: 'bold', color: colors.primary })
                    }),
                    Column({
                        flex: 1,
                        gap: 4,
                        children: [
                            Text({ text: chapter.title, size: 16, weight: 600, color: colors.text, lineHeight: 1.3 }),
                            Text({
                                text: best ? `Mejor ronda: ${best.correct}/${best.total}` : `${questionsFor(chapter.id).length} preguntas`,
                                size: 12,
                                color: colors.textSecondary
                            })
                        ]
                    }),
                    Icon({ name: 'chevron_right', size: 24, color: colors.textSecondary })
                ]
            })
        ]
    })
);

export const PlayScreen = () => {
    const isWide = useWide();
    const progress = useProgress();
    const lastExam = progress.exams[progress.exams.length - 1] || null;
    const totalAnswered = progress.games.answered;
    const accuracy = totalAnswered > 0 ? Math.round((progress.games.correct / totalAnswered) * 100) : 0;
    const bestRounds = {};
    progress.games.rounds.forEach((entry) => {
        const key = entry.mode;
        const prev = bestRounds[key];
        if (!prev || entry.correct > prev.correct) bestRounds[key] = entry;
    });

    return Page({
        gap: isWide ? 24 : 16,
        children: [
            PageTitle({
                title: 'Jugar',
                subtitle:
                    'El examen teórico se aprueba con práctica, no con nervios. Rondas cortas para entrenar el reflejo, un simulacro para medirlo.'
            }),
            Row({
                gap: 8,
                wrap: true,
                width: '100%',
                children: [
                    Pill({ icon: 'bolt', label: `Racha récord: ${progress.games.bestCombo}`, iconColor: colors.warningStrong }),
                    Pill({ icon: 'my_location', label: `${accuracy}% aciertos`, iconColor: colors.successStrong }),
                    Pill({ icon: 'sports_esports', label: `${progress.games.rounds.length} rondas jugadas`, iconColor: colors.textSecondary })
                ]
            }),
            ModeCard({
                icon: 'bolt',
                title: 'Ronda rápida',
                detail: 'Diez preguntas al azar con explicación inmediata. Cada acierto suma 5 XP y alimenta la racha.',
                action: 'Jugar',
                tone: 'brand',
                onPress: () => goTo('/jugar/rapida')
            }),
            ModeCard({
                icon: 'quiz',
                title: 'Simulacro de examen',
                detail: lastExam
                    ? `Último intento: ${lastExam.correct}/${lastExam.total} · ${lastExam.passed ? 'aprobado' : 'sigue entrenando'}. Veinte preguntas sin ayudas: 80% para aprobar.`
                    : 'Veinte preguntas sin ayudas y sin explicaciones hasta el final: 80% para aprobar, como en la municipalidad.',
                action: 'Rendir',
                onPress: () => goTo('/jugar/examen')
            }),
            ModeCard({
                icon: 'traffic',
                title: 'Práctica de señales',
                detail: 'Diez señales, dos direcciones: de la placa al nombre y del nombre a la placa. Tres aciertos dominan cada señal.',
                action: 'Practicar',
                onPress: () => goTo('/practicar')
            }),
            Column({
                gap: 12,
                width: '100%',
                children: [
                    Text({ text: 'Por capítulo', size: 18, weight: 600, color: colors.text }),
                    ...chapters.map((chapter) =>
                        ChapterDrill({ chapter, best: bestRounds[`capitulo:${chapter.id}`] })
                    )
                ]
            })
        ]
    });
};

export default PlayScreen;
