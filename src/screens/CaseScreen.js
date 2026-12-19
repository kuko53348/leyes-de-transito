// screens/CaseScreen.js
// One story, one decision. The options are the same control as the chapter
// questions, and the payoff is the same: the correct answer, the lesson, and
// the exact page of the book that settles it.
import { Container, Column, Row, Text, Button, Image, Icon, colors, goTo, useParams, useState } from 'flet-box';
import { Page, OptionRow, Explanation, useWide, Pill } from '../components/ui.js';
import { getCase } from '../data/index.js';
import { useProgress, markCase } from '../services/progress.js';

// The choice stays in memory for the session, so a revisit can re-read the
// explanation without re-scoring the case.
const choices = {};
const retryFlags = {};

const LETTERS = ['A', 'B', 'C', 'D'];

const LessonPanel = ({ caso, correct = true }) => (
    Container({
        width: '100%',
        padding: 16,
        borderRadius: 12,
        borderLeft: '4px solid ' + colors.primary,
        bgColor: colors.primaryBg,
        children: [
            Column({
                gap: 8,
                width: '100%',
                children: [
                    Row({
                        gap: 8,
                        alignItems: 'center',
                        children: [
                            Icon({ name: 'lightbulb', size: 24, color: colors.primary }),
                            Text({ text: 'La lección', size: 16, weight: 600, color: colors.text })
                        ]
                    }),
                    Text({ text: caso.lesson, size: 14, color: colors.text, lineHeight: 1.5 }),
                    Text({ text: caso.rule, size: 12, color: colors.textSecondary, lineHeight: 1.4 })
                ]
            })
        ]
    })
);

export const CaseScreen = () => {
    const isWide = useWide();
    const { id } = useParams();
    const caso = getCase(id);
    const progress = useProgress();
    const [tick, bump] = useState(`case:choice:${id}`, 0);

    if (!caso) {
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
                        Text({ text: 'Caso no encontrado', size: 18, weight: 600, color: colors.text }),
                        Button({
                            text: 'Volver a los casos',
                            bgColor: colors.primary,
                            color: colors.onPrimary,
                            onPress: () => goTo('/casos')
                        })
                    ]
                })
            ]
        });
    }

    const solved = Boolean(progress.cases[caso.id]?.solved);
    const chosen = choices[caso.id] !== undefined ? choices[caso.id] : null;
    const retrying = Boolean(retryFlags[caso.id]);
    const revealed = !retrying && (chosen !== null || solved);

    const stateFor = (optionIndex) => {
        if (!revealed) return 'idle';
        if (optionIndex === caso.correct) return 'correct';
        if (optionIndex === chosen) return 'wrong';
        return 'idle';
    };

    const choose = (optionIndex) => {
        if (revealed) return;
        choices[caso.id] = optionIndex;
        markCase({ caseId: caso.id, solved: optionIndex === caso.correct });
        bump((value) => value + 1);
    };

    const retry = () => {
        retryFlags[caso.id] = true;
        choices[caso.id] = null;
        bump((value) => value + 1);
    };

    return Page({
        gap: isWide ? 24 : 16,
        children: [
            Column({
                gap: 8,
                width: '100%',
                children: [
                    Row({
                        gap: 8,
                        wrap: true,
                        width: '100%',
                        children: [
                            Pill({ label: 'Caso real', bgColor: colors.primaryBg, borderColor: colors.primaryBg, textColor: colors.primary }),
                            solved && chosen === null
                                ? Pill({ label: 'Resuelto', icon: 'check_circle', iconColor: colors.successStrong })
                                : null
                        ].filter(Boolean)
                    }),
                    Text({ text: caso.title, size: isWide ? 32 : 24, weight: 'bold', color: colors.text, lineHeight: 1.2 }),
                    Text({ text: caso.tagline, size: 16, color: colors.textSecondary, lineHeight: 1.5 })
                ]
            }),
            Image({
                src: caso.image,
                alt: `Ilustración del caso: ${caso.title}`,
                width: '100%',
                borderRadius: 16
            }),
            Column({
                gap: 12,
                width: '100%',
                children: caso.story.map((paragraph) =>
                    Text({ text: paragraph, size: 16, color: colors.text, lineHeight: 1.6 })
                )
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
                            Text({ text: caso.decision, size: 18, weight: 600, color: colors.text, lineHeight: 1.4 }),
                            Column({
                                gap: 8,
                                width: '100%',
                                children: caso.options.map((option, optionIndex) =>
                                    OptionRow({
                                        letter: LETTERS[optionIndex],
                                        text: option,
                                        state: stateFor(optionIndex),
                                        onPress: () => choose(optionIndex)
                                    })
                                )
                            }),
                            revealed ? Explanation({
                                correct: chosen === caso.correct,
                                text: chosen === caso.correct
                                    ? 'Elegiste lo que pide la ley. La explicación completa, abajo.'
                                    : `La mejor decisión era: ${caso.options[caso.correct]}`
                            }) : null
                        ]
                    })
                ]
            }),
            revealed ? LessonPanel({ caso }) : null,
            revealed
                ? Row({
                      gap: 12,
                      width: '100%',
                      children: [
                          Button({
                              text: 'Reintentar',
                              variant: 'outlined',
                              color: colors.primary,
                              onPress: retry
                          })
                      ]
                  })
                : null
        ]
    });
};

export default CaseScreen;
