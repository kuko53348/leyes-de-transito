// screens/GameScreen.js
// The round engine. `rapida` and `capitulo` give instant feedback (the loop:
// answer, explanation, XP, next); `examen` holds all feedback until the end,
// exactly like the municipal test. The whole round lives in module state keyed
// by mode, so an XP re-render never resets a question in flight.
import { Container, Column, Row, Text, Button, Card, Icon, colors, goTo, useState, useParams, useQueryParams, shuffle } from 'flet-box';
import { Page, OptionRow, Explanation, ProgressRow, Pill, useWide } from '../components/ui.js';
import { allQuestions, questionsFor, getChapter } from '../data/index.js';
import {
    recordAnswer,
    recordGameRound,
    recordExam,
    addXp
} from '../services/progress.js';

const LETTERS = ['A', 'B', 'C', 'D'];
const EXAM_SIZE = 20;
const QUICK_SIZE = 10;
const PASS_RATE = 0.8;

let game = null;

const MODE_LABELS = {
    rapida: 'Ronda rápida',
    examen: 'Simulacro de examen',
    capitulo: 'Por capítulo'
};

const buildQuestion = (question) => {
    const order = shuffle([0, 1, 2, 3]);
    return {
        ...question,
        options: order.map((index) => question.options[index]),
        correct: order.indexOf(question.correct)
    };
};

const buildGame = (mode, capId) => {
    let source;
    if (mode === 'rapida') source = shuffle([...allQuestions]).slice(0, QUICK_SIZE);
    else if (mode === 'examen') source = shuffle([...allQuestions]).slice(0, EXAM_SIZE);
    else source = shuffle([...(questionsFor(capId) || [])]);
    return {
        key: `game:${mode}:${capId || ''}`,
        mode,
        capId,
        questions: source.map(buildQuestion),
        index: 0,
        correct: 0,
        combo: 0,
        bestCombo: 0,
        chosen: null,
        done: false,
        reported: false
    };
};

const ResultBanner = ({ passed, correct, total }) => (
    Container({
        width: '100%',
        padding: 16,
        borderRadius: 12,
        bgColor: passed ? colors.successBg : colors.errorBg,
        border: '1px solid ' + (passed ? colors.successStrong : colors.dangerStrong),
        children: [
            Row({
                gap: 12,
                alignItems: 'center',
                width: '100%',
                children: [
                    Icon({
                        name: passed ? 'verified' : 'school',
                        size: 32,
                        color: passed ? colors.successStrong : colors.dangerStrong
                    }),
                    Column({
                        flex: 1,
                        gap: 4,
                        children: [
                            Text({
                                text: passed ? '¡Aprobado! Así se rinde un examen.' : 'Todavía no: sigue entrenando.',
                                size: 16,
                                weight: 600,
                                color: passed ? colors.successStrong : colors.dangerStrong
                            }),
                            Text({
                                text: `${correct} de ${total} correctas · se aprueba con ${Math.round(PASS_RATE * 100)}%.`,
                                size: 14,
                                color: colors.text
                            })
                        ]
                    })
                ]
            })
        ]
    })
);

export const GameScreen = () => {
    const isWide = useWide();
    const { mode } = useParams();
    const query = useQueryParams();
    const capId = query.cap || null;
    const [tick, bump] = useState('game:tick', 0);

    if (!game || game.key !== `game:${mode}:${capId || ''}`) {
        game = buildGame(mode, capId);
    }

    if (game.done && !game.reported) {
        game.reported = true;
        recordGameRound({ mode: game.mode === 'capitulo' ? `capitulo:${game.capId}` : game.mode, correct: game.correct, total: game.questions.length, bestCombo: game.bestCombo });
        if (game.mode === 'examen') {
            recordExam({ correct: game.correct, total: game.questions.length });
        } else {
            const share = game.correct / game.questions.length;
            addXp(game.correct === game.questions.length ? 50 : share >= PASS_RATE ? 20 : 10);
        }
    }

    const chapter = capId ? getChapter(capId) : null;
    const question = game.questions[game.index];
    const answered = game.chosen !== null;

    const choose = (optionIndex) => {
        if (answered || game.done) return;
        game.chosen = optionIndex;
        const correct = optionIndex === question.correct;
        if (correct) {
            game.correct += 1;
            game.combo += 1;
            game.bestCombo = Math.max(game.bestCombo, game.combo);
        } else {
            game.combo = 0;
        }
        recordAnswer({ correct });
        if (game.mode === 'examen') {
            game.chosen = null;
            game.index += 1;
            if (game.index >= game.questions.length) game.done = true;
        }
        bump((value) => value + 1);
    };

    const next = () => {
        game.chosen = null;
        game.index += 1;
        if (game.index >= game.questions.length) game.done = true;
        bump((value) => value + 1);
    };

    const restart = () => {
        game = buildGame(game.mode, game.capId);
        bump((value) => value + 1);
    };

    const stateFor = (optionIndex) => {
        if (!answered) return 'idle';
        if (optionIndex === question.correct) return 'correct';
        if (optionIndex === game.chosen) return 'wrong';
        return 'idle';
    };

    if (game.done) {
        const passed = game.correct / game.questions.length >= PASS_RATE;
        return Page({
            gap: isWide ? 24 : 16,
            children: [
                Container({
                    width: '100%',
                    padding: 24,
                    borderRadius: 16,
                    border: '1px solid ' + colors.border,
                    bgColor: colors.card,
                    alignItems: 'center',
                    gap: 12,
                    children: [
                        Icon({
                            name: game.correct === game.questions.length ? 'emoji_events' : passed ? 'thumb_up' : 'school',
                            size: 48,
                            color: game.correct === game.questions.length ? colors.warningStrong : colors.primary
                        }),
                        Text({
                            text: `${game.correct} de ${game.questions.length}`,
                            size: 40,
                            weight: 'bold',
                            color: colors.text
                        }),
                        Text({
                            text: game.correct === game.questions.length
                                ? 'Ronda perfecta: +50 XP extra.'
                                : `Mejor racha: ${game.bestCombo} seguidas. Revisa abajo cada explicación.`,
                            size: 16,
                            color: colors.textSecondary,
                            lineHeight: 1.5
                        }),
                        Row({
                            gap: 12,
                            wrap: true,
                            justifyContent: 'center',
                            width: '100%',
                            children: [
                                Button({
                                    text: 'Otra ronda',
                                    iconRight: 'refresh',
                                    bgColor: colors.primary,
                                    color: colors.onPrimary,
                                    onPress: restart
                                }),
                                Button({
                                    text: 'Modos de juego',
                                    variant: 'outlined',
                                    color: colors.primary,
                                    onPress: () => goTo('/jugar')
                                })
                            ]
                        })
                    ]
                }),
                game.mode === 'examen' ? ResultBanner({ passed, correct: game.correct, total: game.questions.length }) : null,
                Column({
                    gap: 16,
                    width: '100%',
                    children: [
                        Text({ text: 'Revisión completa', size: 18, weight: 600, color: colors.text }),
                        ...game.questions.map((entry, index) =>
                            Container({
                                width: '100%',
                                padding: 16,
                                borderRadius: 12,
                                border: '1px solid ' + colors.border,
                                bgColor: colors.card,
                                children: [
                                    Column({
                                        gap: 8,
                                        width: '100%',
                                        children: [
                                            Text({ text: `${index + 1}. ${entry.q}`, size: 14, weight: 600, color: colors.text, lineHeight: 1.4 }),
                                            Text({
                                                text: `Respuesta correcta: ${entry.options[entry.correct]}`,
                                                size: 14,
                                                color: colors.successStrong,
                                                lineHeight: 1.4
                                            }),
                                            Text({ text: entry.why, size: 12, color: colors.textSecondary, lineHeight: 1.4 })
                                        ]
                                    })
                                ]
                            })
                        )
                    ]
                })
            ]
        });
    }

    return Page({
        gap: isWide ? 24 : 16,
        children: [
            Row({
                gap: 8,
                alignItems: 'center',
                wrap: true,
                width: '100%',
                children: [
                    Pill({
                        label: chapter ? `Capítulo ${chapter.number}` : MODE_LABELS[game.mode] || 'Ronda',
                        bgColor: colors.primaryBg,
                        borderColor: colors.primaryBg,
                        textColor: colors.primary
                    }),
                    Pill({ label: `${game.index + 1}/${game.questions.length}`, bgColor: colors.card }),
                    game.combo >= 2
                        ? Pill({
                              icon: 'bolt',
                              label: `Racha ${game.combo}`,
                              iconColor: colors.warningStrong,
                              bgColor: colors.warningBg,
                              borderColor: colors.warningBg
                          })
                        : null
                ].filter(Boolean)
            }),
            ProgressRow({ value: game.index + (answered ? 1 : 0), max: game.questions.length }),
            Column({
                gap: 12,
                width: '100%',
                children: [
                    Text({ text: question.q, size: 18, weight: 600, color: colors.text, lineHeight: 1.4 }),
                    Column({
                        gap: 8,
                        width: '100%',
                        children: question.options.map((option, optionIndex) =>
                            OptionRow({
                                letter: LETTERS[optionIndex],
                                text: option,
                                state: stateFor(optionIndex),
                                onPress: () => choose(optionIndex)
                            })
                        )
                    })
                ]
            }),
            answered && game.mode !== 'examen'
                ? Column({
                      gap: 12,
                      width: '100%',
                      children: [
                          Row({
                              gap: 8,
                              width: '100%',
                              children: [
                                  game.chosen === question.correct
                                      ? Pill({ icon: 'add', label: '+5 XP', iconColor: colors.successStrong, bgColor: colors.successBg, borderColor: colors.successBg })
                                      : Pill({ icon: 'add', label: '+1 XP', iconColor: colors.textSecondary })
                              ]
                          }),
                          Explanation({
                              correct: game.chosen === question.correct,
                              text: question.why
                          }),
                          Button({
                              text: game.index + 1 >= game.questions.length ? 'Ver resultados' : 'Siguiente',
                              iconRight: 'arrow_forward',
                              bgColor: colors.primary,
                              color: colors.onPrimary,
                              fullWidth: true,
                              onPress: next
                          })
                      ]
                  })
                : game.mode === 'examen'
                  ? Text({
                        text: 'Sin ayudas hasta el final: responde y pasa a la siguiente. La revisión completa aparece al terminar.',
                        size: 12,
                        color: colors.textSecondary
                    })
                  : null
        ]
    });
};

export default GameScreen;
