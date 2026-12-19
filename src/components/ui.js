// components/ui.js
// The pieces every screen repeats: the reading column, the heading, the option
// row, the feedback panel. They are here once so a new screen cannot invent a
// fourth card padding or a fifth shade of red.
import { Container, Column, Row, Text, Icon, colors, useState, atLeast } from 'flet-box';

// Reads the same breakpoint state the shell keeps in `app.js`, so a screen and
// its chrome can never disagree about which layout they are drawing.
export const useWide = () => {
    const [isWide] = useState('isWide', atLeast('md'));
    return isWide.valueOf() === true;
};

export const Page = ({ children, gap = 24, wide = false }) => {
    const isWide = useWide();
    return Container({
        flex: 1,
        width: '100%',
        overflow: 'auto',
        padding: isWide ? 32 : 16,
        // Transparent on purpose: the shell paints the wallpaper and this page
        // sits on top of it - an opaque page hid it (and flashed as a ghost
        // when the content repainted on a press).
        child: Column({
            width: '100%',
            maxWidth: wide ? 1024 : 880,
            margin: '0 auto',
            gap: gap,
            children
        })
    });
};

export const PageTitle = ({ title, subtitle }) => {
    const isWide = useWide();
    return Column({
        gap: 8,
        children: [
            Text({
                text: title,
                size: isWide ? 32 : 24,
                weight: 'bold',
                color: colors.text,
                lineHeight: 1.2
            }),
            subtitle
                ? Text({
                      text: subtitle,
                      size: 16,
                      color: colors.textSecondary,
                      lineHeight: 1.5
                  })
                : null
        ].filter(Boolean)
    });
};

export const SectionTitle = ({ text, action }) =>
    Row({
        width: '100%',
        alignItems: 'center',
        justifyContent: 'space-between',
        gap: 12,
        children: [
            Text({ text, size: 18, weight: 'bold', color: colors.text, flex: 1 }),
            action || null
        ].filter(Boolean)
    });

/** @param {{ icon?: string, label: string, bgColor?: string, textColor?: string, iconColor?: string, borderColor?: string }} props */
export const Pill = ({ icon, label, bgColor, textColor, iconColor, borderColor }) =>
    Container({
        direction: 'row',
        gap: 4,
        alignItems: 'center',
        height: 32,
        paddingLeft: 8,
        paddingRight: 8,
        borderRadius: 999,
        bgColor: bgColor || colors.surface,
        border: '1px solid ' + (borderColor || colors.border),
        children: [
            icon ? Icon({ name: icon, size: 16, color: iconColor || textColor || colors.text }) : null,
            Text({ text: label, size: 12, weight: 600, color: textColor || colors.text })
        ].filter(Boolean)
    });

/** @param {{ value: any, label: string, color?: string }} props */
export const Stat = ({ value, label, color }) =>
    Column({
        width: 'auto',
        gap: 4,
        children: [
            Text({ text: value, size: 24, weight: 'bold', color: color || colors.text }),
            Text({ text: label, size: 12, color: colors.textSecondary })
        ]
    });

// The colours of an answer row. `idle` is the only state that reacts to a tap;
// once the answer is written down, the row stops being a control.
// A function, not a const: the tokens move with the theme, and a table frozen
// at module load keeps painting the boot theme after the reader toggles it.
const optionTone = (state) => {
    switch (state) {
        case 'selected':
            return { bg: colors.primaryBg, border: colors.primary, letter: colors.primary, icon: null };
        case 'correct':
            return { bg: colors.successBg, border: colors.successStrong, letter: colors.successStrong, icon: 'check_circle' };
        case 'wrong':
            return { bg: colors.errorBg, border: colors.dangerStrong, letter: colors.dangerStrong, icon: 'cancel' };
        default:
            return { bg: colors.card, border: colors.border, letter: colors.textSecondary, icon: null };
    }
};

export const OptionRow = ({ letter, text, state = 'idle', onPress }) => {
    const tone = optionTone(state);
    const interactive = state === 'idle' && typeof onPress === 'function';
    const pressProps = interactive
        ? { onPress, cursor: 'pointer', role: 'button', tabIndex: 0 }
        : {};

    return Row({
        ...pressProps,
        width: '100%',
        gap: 12,
        alignItems: 'center',
        padding: 12,
        borderRadius: 12,
        backgroundColor: tone.bg,
        border: '1px solid ' + tone.border,
        children: [
            Container({
                width: 32,
                height: 32,
                borderRadius: 999,
                bgColor: colors.card,
                border: '1px solid ' + tone.border,
                justifyContent: 'center',
                alignItems: 'center',
                flexShrink: 0,
                child: Text({ text: letter, size: 14, weight: 'bold', color: tone.letter })
            }),
            Text({ text, size: 16, color: colors.text, lineHeight: 1.4, flex: 1 }),
            tone.icon ? Icon({ name: tone.icon, size: 24, color: tone.letter }) : null
        ].filter(Boolean)
    });
};

// The explanation that follows every answer, right or wrong. It is the lesson,
// not a scold: the same panel appears whether the answer was correct or not.
export const Explanation = ({ correct = true, text }) =>
    Container({
        width: '100%',
        padding: 12,
        borderRadius: 12,
        bgColor: correct ? colors.successBg : colors.errorBg,
        borderLeft: '4px solid ' + (correct ? colors.successStrong : colors.dangerStrong),
        direction: 'row',
        gap: 12,
        alignItems: 'flex-start',
        children: [
            Icon({
                name: correct ? 'check_circle' : 'error',
                size: 24,
                color: correct ? colors.successStrong : colors.dangerStrong
            }),
            Column({
                gap: 4,
                flex: 1,
                children: [
                    Text({
                        text: correct ? 'Bien resuelto' : 'Así se aprende',
                        size: 14,
                        weight: 'bold',
                        color: correct ? colors.successStrong : colors.dangerStrong
                    }),
                    Text({ text, size: 14, color: colors.text, lineHeight: 1.5 })
                ]
            })
        ]
    });

/** @param {{ value: number, max: number, color?: string, width?: number | string }} props */
export const ProgressRow = ({ value, max, color, width = '100%' }) =>
    Container({
        width,
        height: 8,
        borderRadius: 999,
        bgColor: colors.border,
        overflow: 'hidden',
        children: [
            Container({
                width: `${Math.max(0, Math.min(100, Math.round((value / Math.max(1, max)) * 100)))}%`,
                height: 8,
                borderRadius: 999,
                bgColor: color || colors.primary
            })
        ]
    });

/** @param {{ icon: string, title: string, detail?: string, color?: string }} props */
export const InfoRow = ({ icon, title, detail, color }) =>
    Row({
        width: '100%',
        gap: 12,
        alignItems: 'flex-start',
        children: [
            Icon({ name: icon, size: 24, color: color || colors.primary }),
            Column({
                gap: 4,
                flex: 1,
                children: [
                    Text({ text: title, size: 16, weight: 600, color: colors.text }),
                    detail
                        ? Text({ text: detail, size: 14, color: colors.textSecondary, lineHeight: 1.5 })
                        : null
                ].filter(Boolean)
            })
        ]
    });
