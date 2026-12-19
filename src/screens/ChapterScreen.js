// screens/ChapterScreen.js
// One chapter, two halves: the reading, then the questions. The answers stay
// hidden while answering and are graded at the end — with the real-life
// explanation on every question, right or wrong, because the lesson is the same
// either way.
import { Container, Column, Row, Text, Button, Icon, Image, colors, goTo, useParams, useState } from 'flet-box';
import { Page, OptionRow, Explanation, useWide, Pill } from '../components/ui.js';
import { Blocks } from '../components/Blocks.js';
import { chapters, getChapter } from '../data/index.js';
import { useProgress, setChapterAnswer, finishChapter } from '../services/progress.js';

// A second attempt at the chapter's questions, kept in memory only: repeating
// never re-awards XP and never rewrites the saved score.
const retries = {};

const LETTERS = ['A', 'B', 'C', 'D'];

const QuestionCard = ({ question, index, answers, revealed, onSelect }) => {
    const chosen = answers[index];

    const stateFor = (optionIndex) => {
        if (!revealed) return chosen === optionIndex ? 'selected' : 'idle';
        if (optionIndex === question.correct) return 'correct';
        if (optionIndex === chosen) return 'wrong';
        return 'idle';
    };

    return Column({
        gap: 12,
        width: '100%',
        children: [
            Text({ text: `${index + 1}. ${question.q}`, size: 16, weight: 600, color: colors.text, lineHeight: 1.4 }),
            Column({
                gap: 8,
                width: '100%',
                children: question.options.map((option, optionIndex) =>
                    OptionRow({
                        letter: LETTERS[optionIndex],
                        text: option,
                        state: stateFor(optionIndex),
                        onPress: () => onSelect(index, optionIndex)
                    })
                )
            }),
            revealed ? Explanation({ correct: chosen === question.correct, text: question.why }) : null
        ]
    });
};

const SummaryCard = ({ correct, total }) => (
    Container({
        width: '100%',
        padding: 16,
        borderRadius: 12,
        border: '1px solid ' + colors.border,
        bgColor: colors.card,
        children: [
            Row({
                gap: 12,
                alignItems: 'center',
                width: '100%',
                children: [
                    Icon({
                        name: correct === total ? 'grade' : correct >= total * 0.6 ? 'thumb_up' : 'school',
                        size: 32,
                        color: correct === total ? colors.warningStrong : colors.primary
                    }),
                    Column({
                        flex: 1,
                        gap: 4,
                        children: [
                            Text({
                                text: correct === total
                                    ? 'Perfecto: ni una sola falla.'
                                    : `Acertaste ${correct} de ${total}.`,
                                size: 16,
                                weight: 600,
                                color: colors.text
                            }),
                            Text({
                                text: 'Cada explicación está debajo de su pregunta: la regla y qué pasa en la calle.',
                                size: 12,
                                color: colors.textSecondary,
                                lineHeight: 1.4
                            })
                        ]
                    })
                ]
            })
        ]
    })
);

export const ChapterScreen = () => {
    const isWide = useWide();
    const { id } = useParams();
    const chapter = getChapter(id);
    const progress = useProgress();
    const [tick, bump] = useState(`chapter:attempt:${id}`, 0);

    if (!chapter) {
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
                        Text({ text: 'Capítulo no encontrado', size: 18, weight: 600, color: colors.text }),
                        Button({
                            text: 'Volver al libro',
                            bgColor: colors.primary,
                            color: colors.onPrimary,
                            onPress: () => goTo('/libro')
                        })
                    ]
                })
            ]
        });
    }

    const saved = progress.chapters[chapter.id] || { answered: {}, done: false, score: null };
    const retry = retries[chapter.id];
    const answers = retry ? retry.answers : saved.answered;
    const revealed = retry ? retry.revealed : Boolean(saved.done);
    const answeredCount = chapter.questions.filter((question, index) => answers[index] !== undefined).length;
    const allAnswered = answeredCount === chapter.questions.length;
    const correctCount = chapter.questions.reduce((sum, question, index) => sum + (answers[index] === question.correct ? 1 : 0), 0);

    const select = (index, choice) => {
        if (revealed) return;
        if (retry) {
            retry.answers[index] = choice;
            bump((value) => value + 1);
            return;
        }
        setChapterAnswer(chapter.id, index, choice);
    };

    const reveal = () => {
        if (!allAnswered || revealed) return;
        if (retry) {
            retry.revealed = true;
            bump((value) => value + 1);
            return;
        }
        finishChapter(chapter.id, chapter.questions);
    };

    const restart = () => {
        retries[chapter.id] = { answers: {}, revealed: false };
        bump((value) => value + 1);
    };

    const chapterIndex = chapters.findIndex((entry) => entry.id === chapter.id);
    const nextChapter = chapters[chapterIndex + 1] || null;

    return Page({
        gap: isWide ? 24 : 16,
        children: [
            Column({
                gap: 8,
                width: '100%',
                children: [
                    Row({
                        gap: 8,
                        alignItems: 'center',
                        wrap: true,
                        width: '100%',
                        children: [
                            Pill({ label: `Capítulo ${chapter.number}`, bgColor: colors.primaryBg, borderColor: colors.primaryBg, textColor: colors.primary }),
                            Pill({ label: `${chapter.minutes} min`, icon: 'schedule', iconColor: colors.textSecondary })
                        ]
                    }),
                    Text({ text: chapter.title, size: isWide ? 32 : 24, weight: 'bold', color: colors.text, lineHeight: 1.2 }),
                    Text({ text: chapter.tagline, size: 16, color: colors.textSecondary, lineHeight: 1.5 }),
                    Image({
                        src: chapter.image,
                        alt: `Portada del capítulo ${chapter.number}: ${chapter.title}`,
                        width: '100%',
                        height: isWide ? 240 : 160,
                        fit: 'cover',
                        borderRadius: 16
                    })
                ]
            }),
            Column({
                gap: 24,
                width: '100%',
                children: chapter.sections.map((section) =>
                    Column({
                        gap: 16,
                        width: '100%',
                        children: [
                            Text({ text: section.title, size: 18, weight: 600, color: colors.text, lineHeight: 1.3 }),
                            Blocks({ blocks: section.blocks })
                        ]
                    })
                )
            }),
            Column({
                gap: 16,
                width: '100%',
                paddingTop: 8,
                children: [
                    Text({ text: 'Preguntas del capítulo', size: 24, weight: 'bold', color: colors.text }),
                    Text({
                        text: 'Responde sin ver las respuestas: al final las revisamos todas juntas, con la explicación de cada una.',
                        size: 14,
                        color: colors.textSecondary,
                        lineHeight: 1.5
                    }),
                    revealed ? SummaryCard({ correct: correctCount, total: chapter.questions.length }) : null,
                    ...chapter.questions.map((question, index) =>
                        QuestionCard({
                            question,
                            index,
                            answers,
                            revealed,
                            onSelect: select
                        })
                    ),
                    revealed
                        ? Row({
                              gap: 12,
                              wrap: true,
                              width: '100%',
                              children: [
                                  Button({
                                      text: 'Reintentar preguntas',
                                      variant: 'outlined',
                                      color: colors.primary,
                                      onPress: restart
                                  }),
                                  nextChapter
                                      ? Button({
                                            text: `Ir al capítulo ${nextChapter.number}`,
                                            iconRight: 'arrow_forward',
                                            bgColor: colors.primary,
                                            color: colors.onPrimary,
                                            onPress: () => goTo(`/libro/${nextChapter.id}`)
                                        })
                                      : null
                              ].filter(Boolean)
                          })
                        : Column({
                              gap: 12,
                              width: '100%',
                              children: [
                                  allAnswered
                                      ? Button({
                                            text: 'Ver resultados',
                                            iconRight: 'arrow_forward',
                                            bgColor: colors.primary,
                                            color: colors.onPrimary,
                                            fullWidth: true,
                                            onPress: reveal
                                        })
                                      : Text({
                                            text: `Te ${chapter.questions.length - answeredCount === 1 ? 'falta' : 'faltan'} ${chapter.questions.length - answeredCount} ${chapter.questions.length - answeredCount === 1 ? 'pregunta' : 'preguntas'} por responder.`,
                                            size: 12,
                                            color: colors.textSecondary
                                        })
                              ]
                          })
                ]
            })
        ]
    });
};

export default ChapterScreen;
