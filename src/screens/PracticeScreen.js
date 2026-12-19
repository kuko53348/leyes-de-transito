// screens/PracticeScreen.js
// The sign drill: ten rounds, two directions (plate→name and name→plate), a
// combo that grows with every correct answer, and XP on every answer. The
// round survives app re-renders in module state, keyed by the family filter.
import { Container, Column, Row, Text, Button, Card, Icon, colors, goTo, useState, shuffle, useQueryParams } from 'flet-box';
import { Page, OptionRow, Explanation, ProgressRow, Pill, useWide } from '../components/ui.js';
import { SignWidget } from '../components/SignWidget.js';
import { signals } from '../data/index.js';
import { useProgress, recordSign } from '../services/progress.js';

const LETTERS = ['A', 'B', 'C', 'D'];
const ROUND_SIZE = 10;

let round = null;

const buildRound = (family) => {
    const pool = family ? signals.filter((sign) => sign.family === family) : signals;
    const source = shuffle([...pool]);
    const picks = source.slice(0, Math.min(ROUND_SIZE, pool.length));
    const questions = picks.map((sign, index) => {
        const askName = index % 2 === 0;
        const distractors = shuffle(signals.filter((item) => item.id !== sign.id && (!family || item.family === family))).slice(0, 3);
        const options = shuffle([sign, ...distractors]);
        return {
            kind: askName ? 'name' : 'sign',
            target: sign,
            options,
            prompt: askName ? '¿Cómo se llama esta señal?' : `¿Cuál es la placa de "${sign.name}"?`
        };
    });
    return {
        key: `practice:${family || 'all'}`,
        questions,
        index: 0,
        correct: 0,
        combo: 0,
        bestCombo: 0,
        chosen: null,
        done: false
    };
};

const plateTone = (state) => {
    if (state === 'correct') return { bg: colors.successBg, border: colors.successStrong };
    if (state === 'wrong') return { bg: colors.errorBg, border: colors.dangerStrong };
    if (state === 'selected') return { bg: colors.primaryBg, border: colors.primary };
    return { bg: colors.card, border: colors.border };
};

const PlateOption = ({ sign, state, onPress }) => {
    const tone = plateTone(state);
    const interactive = state === 'idle';
    return Card({
        onPress: interactive ? onPress : undefined,
        cursor: interactive ? 'pointer' : 'default',
        bgColor: tone.bg,
        borderColor: tone.border,
        elevation: 0,
        padding: 8,
        borderRadius: 16,
        flexBasis: 'calc(50% - 8px)',
        flexGrow: 1,
        children: [
            Column({
                gap: 8,
                alignItems: 'center',
                width: '100%',
                children: [
                    SignWidget({ sign, size: 72 }),
                    Text({ text: sign.name, size: 12, color: colors.text, align: 'center', lineHeight: 1.3 })
                ]
            })
        ]
    });
};

const stateFor = (round, question, option) => {
    const answered = round.chosen !== null;
    if (!answered) return 'idle';
    if (option.id === question.target.id) return 'correct';
    if (round.chosen === option.id) return 'wrong';
    return 'idle';
};

export const PracticeScreen = () => {
    const isWide = useWide();
    const query = useQueryParams();
    const family = query.family || null;
    const [tick, bump] = useState('practice:tick', 0);
    useProgress();

    if (!round || round.key !== `practice:${family || 'all'}`) {
        round = buildRound(family);
    }

    const question = round.questions[round.index];
    const answered = round.chosen !== null;

    const choose = (optionId) => {
        if (answered) return;
        round.chosen = optionId;
        const correct = optionId === question.target.id;
        if (correct) {
            round.correct += 1;
            round.combo += 1;
            round.bestCombo = Math.max(round.bestCombo, round.combo);
        } else {
            round.combo = 0;
        }
        recordSign({ signId: question.target.id, correct });
        bump((value) => value + 1);
    };

    const next = () => {
        round.chosen = null;
        if (round.index + 1 >= round.questions.length) {
            round.done = true;
        } else {
            round.index += 1;
        }
        bump((value) => value + 1);
    };

    const restart = () => {
        round = buildRound(family);
        bump((value) => value + 1);
    };

    if (round.done) {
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
                            name: round.correct >= 8 ? 'emoji_events' : round.correct >= 5 ? 'thumb_up' : 'school',
                            size: 48,
                            color: round.correct >= 8 ? colors.warningStrong : colors.primary
                        }),
                        Text({ text: `${round.correct} de ${round.questions.length}`, size: 40, weight: 'bold', color: colors.text }),
                        Text({
                            text: round.correct === round.questions.length
                                ? 'Perfecto: ninguna señal te sorprende.'
                                : `Mejor racha: ${round.bestCombo} seguidas. Cada señal que fallaste vuelve a aparecer en la próxima ronda.`,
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
                                    text: 'Ver señales',
                                    variant: 'outlined',
                                    color: colors.primary,
                                    onPress: () => goTo('/senales')
                                })
                            ]
                        })
                    ]
                })
            ]
        });
    }

    return Page({
        gap: isWide ? 24 : 16,
        children: [
            Row({
                gap: 12,
                alignItems: 'center',
                width: '100%',
                children: [
                    Pill({
                        label: `${round.index + 1}/${round.questions.length}`,
                        bgColor: colors.primaryBg,
                        borderColor: colors.primaryBg,
                        textColor: colors.primary
                    }),
                    round.combo >= 2
                        ? Pill({
                              icon: 'bolt',
                              label: `Racha ${round.combo}`,
                              iconColor: colors.warningStrong,
                              bgColor: colors.warningBg,
                              borderColor: colors.warningBg
                          })
                        : null,
                    Text({ text: `${round.correct} aciertos`, size: 12, color: colors.textSecondary, flex: 1, align: 'right' })
                ].filter(Boolean)
            }),
            ProgressRow({ value: round.index + (answered ? 1 : 0), max: round.questions.length }),
            Column({
                gap: 12,
                width: '100%',
                alignItems: 'center',
                children: [
                    question.kind === 'name'
                        ? Column({
                              gap: 12,
                              alignItems: 'center',
                              width: '100%',
                              children: [
                                  SignWidget({ sign: question.target, size: 112 }),
                                  Text({ text: question.prompt, size: 18, weight: 600, color: colors.text })
                              ]
                          })
                        : Text({ text: question.prompt, size: 18, weight: 600, color: colors.text, align: 'center', lineHeight: 1.4 })
                ]
            }),
            question.kind === 'name'
                ? Column({
                      gap: 8,
                      width: '100%',
                      children: question.options.map((option, optionIndex) =>
                          OptionRow({
                              letter: LETTERS[optionIndex],
                              text: option.name,
                              state: stateFor(round, question, option),
                              onPress: () => choose(option.id)
                          })
                      )
                  })
                : Row({
                      gap: 12,
                      wrap: true,
                      width: '100%',
                      children: question.options.map((option) =>
                          PlateOption({
                              sign: option,
                              state: stateFor(round, question, option),
                              onPress: () => choose(option.id)
                          })
                      )
                  }),
            answered
                ? Column({
                      gap: 12,
                      width: '100%',
                      children: [
                          Explanation({
                              correct: round.chosen === question.target.id,
                              text: `${question.target.meaning} ${question.target.key}`
                          }),
                          Button({
                              text: round.index + 1 >= round.questions.length ? 'Ver resultados' : 'Siguiente',
                              iconRight: 'arrow_forward',
                              bgColor: colors.primary,
                              color: colors.onPrimary,
                              fullWidth: true,
                              onPress: next
                          })
                      ]
                  })
                : null
        ]
    });
};

export default PracticeScreen;
