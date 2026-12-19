// screens/BookScreen.js
// The shelf. Progress per chapter comes from the one progress service, so this
// screen, the home dashboard and the drawer can never tell different stories.
import { Column, Row, Text, Card, Icon, Image, Container, colors, goTo } from 'flet-box';
import { Page, PageTitle, ProgressRow, useWide } from '../components/ui.js';
import { chapters } from '../data/index.js';
import { useProgress, chapterSummary } from '../services/progress.js';

const ChapterCard = ({ chapter, progress }) => {
    const entry = progress.chapters[chapter.id];
    const answered = entry ? Object.keys(entry.answered).length : 0;
    const total = chapter.questions.length;
    const done = entry?.done;

    return Card({
        onPress: () => goTo(`/libro/${chapter.id}`),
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
                    Image({
                        src: chapter.image,
                        alt: `Portada del capítulo ${chapter.number}: ${chapter.title}`,
                        width: 96,
                        height: 64,
                        fit: 'cover',
                        borderRadius: 12,
                        flexShrink: 0
                    }),
                    Column({
                        flex: 1,
                        gap: 4,
                        children: [
                            Text({
                                text: `Capítulo ${chapter.number}`,
                                size: 12,
                                weight: 600,
                                color: colors.textSecondary
                            }),
                            Text({ text: chapter.title, size: 16, weight: 600, color: colors.text, lineHeight: 1.3 }),
                            Text({
                                text: done && entry.score
                                    ? `Completado · ${entry.score.correct}/${entry.score.total} correctas`
                                    : answered > 0
                                      ? `Empezado · ${answered}/${total} respondidas`
                                      : `${chapter.minutes} min de lectura`,
                                size: 12,
                                color: colors.textSecondary
                            })
                        ]
                    }),
                    done
                        ? Icon({ name: 'check_circle', size: 24, color: colors.successStrong })
                        : Icon({ name: 'chevron_right', size: 24, color: colors.textSecondary })
                ]
            })
        ]
    });
};

export const BookScreen = () => {
    const isWide = useWide();
    const progress = useProgress();
    const summary = chapterSummary();
    const donePct = chapters.length > 0 ? Math.round((summary.done / chapters.length) * 100) : 0;

    return Page({
        gap: isWide ? 24 : 16,
        children: [
            PageTitle({
                title: 'El libro oficial',
                subtitle:
                    'Los nueve capítulos del Libro para la conducción en Chile (CONASET 2026), contados para que los entiendas, no para que los memorices. Cada capítulo cierra con sus preguntas.'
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
                            Row({
                                gap: 12,
                                alignItems: 'center',
                                width: '100%',
                                children: [
                                    Text({
                                        text: `${summary.done} de ${chapters.length} capítulos completados`,
                                        size: 14,
                                        weight: 600,
                                        color: colors.text,
                                        flex: 1
                                    }),
                                    summary.total > 0
                                        ? Text({
                                              text: `${summary.correct}/${summary.total} correctas`,
                                              size: 12,
                                              color: colors.textSecondary
                                          })
                                        : null
                                ].filter(Boolean)
                            }),
                            ProgressRow({ value: donePct, max: 100 })
                        ]
                    })
                ]
            }),
            Column({
                gap: isWide ? 16 : 12,
                width: '100%',
                children: chapters.map((chapter) => ChapterCard({ chapter, progress }))
            }),
            Row({
                width: '100%',
                gap: 8,
                alignItems: 'center',
                wrap: true,
                children: [
                    Icon({ name: 'info', size: 16, color: colors.textSecondary }),
                    Text({
                        text: 'Las respuestas de cada capítulo se revisan al final: si fallas, te explicamos la regla y qué pasa en la calle.',
                        size: 12,
                        color: colors.textSecondary,
                        flex: 1
                    })
                ]
            })
        ]
    });
};

export default BookScreen;
