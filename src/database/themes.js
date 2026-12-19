// database/themes.js
// The app's whole design system lives here. Every value is measured with the
// framework's own `color().contrastRatio()` against the surface it is written on:
// the number sits next to the pair that needs it, because a token that cannot
// carry AA text is decoration, not a color.
import { applyAccentPreference, registerPalette } from 'flet-box';

export const lightColors = {
    // This file's `primary` is replaced at boot by the `yellow` accent family
    // below: #713f12 on a light page, carrying white at 8.67:1. The value stays
    // here because the palette is also read before `applyAccentPreference` runs
    // and by any code that asks a palette directly.
    primary: '#0f172a',
    secondary: '#8b5cf6',
    success: '#10b981',
    warning: '#f59e0b',
    // The error signal: a badge, a border, an icon. 3.76:1 as words on this page,
    // so it is never the label of a button.
    danger: '#ef4444',
    // The readable red, both ways: 6.47:1 as words on white, 6.47:1 with white
    // written on it, 5.42:1 inside `errorBg`. Use it for the words and the plate.
    dangerStrong: '#b91c1c',
    // The readable green and amber: 5.48:1 and 5.02:1, in both directions, so
    // they may be a label, an icon that carries meaning, or a plate.
    successStrong: '#047857',
    warningStrong: '#b45309',
    // `*Plate` is the fill white words sit on. On this page it is the same tone
    // as the matching Strong, and it is a separate name because on a dark page the
    // two part ways: the readable red goes light, the plate goes dark.
    dangerPlate: '#b91c1c',
    successPlate: '#047857',
    warningPlate: '#b45309',
    // White is the only ink that reads on `dangerPlate` in both themes:
    // 6.47:1 on light, 10.02:1 on dark. It never changes side, unlike
    // `onPrimary`, which turns dark along with the page.
    onDanger: '#ffffff',
    // Ink written over a scrimmed photograph. The photo is the same image in
    // both themes, so its ink cannot flip with the page; the scrim's near-black
    // keeps this white above AA in light and dark alike.
    onPhoto: '#ffffff',
    // `info` (#3b82f6) carries white at 3.68:1, so a filled chip or a tooltip in
    // the info hue needs this one: 6.70:1 in both directions.
    infoStrong: '#1d4ed8',
    infoPlate: '#1d4ed8',
    info: '#3b82f6',
    background: '#ffffff',
    surface: '#f8fafc',
    text: '#0f172a',
    textSecondary: '#64748b',
    textDisabled: '#94a3b8',
    border: '#e2e8f0',
    overlay: 'rgba(0, 0, 0, 0.5)',
    shadow: 'rgba(0, 0, 0, 0.1)',
    // What to write on a brand fill, and the soft plate that replaces
    // `colors.primary + '15'`. The plate is a lifted gray rather than a tint of
    // a hue, because the brand has no hue: the page ink sits on it at 14.56:1, and
    // since the neutral brand *is* that ink a chip written in `colors.primary`
    // measures the same. One limit: `textSecondary` below (#64748b) on this plate
    // is 3.88:1, so a caption inside a `primaryBg` area uses `colors.text`.
    onPrimary: '#ffffff',
    primaryBg: '#e7e8ea',
    // The translucent surface for a card with `backdropFilter`. A token, so the
    // app never hand-writes an `rgba()` the clean-UI gate would reject.
    glass: 'rgba(255, 255, 255, 0.66)',
    glassBorder: 'rgba(255, 255, 255, 0.75)',
    error: '#ff3b30',
    errorBg: '#ffe5e5',
    successBg: '#e5f5e5',
    warningBg: '#fff5e5',
    infoBg: '#e5f5ff',
    divider: '#eeeeee',
    card: '#ffffff',
    // The plates of the traffic signs in `SignWidget`. They are objects of the
    // road, not surfaces of the interface, so the same values are declared in
    // both palettes: a PARE is the same red in daylight and at night. The pairs
    // written on them are measured — white on `signRed` 5.62:1, white on
    // `signBlue` 5.75:1, white on `signGreen` 5.13:1, the page's near-black on
    // `signYellow` 8.65:1 and on `signOrange` 5.53:1, so every label is AA.
    signRed: '#c62828',
    signBlue: '#1565c0',
    signGreen: '#2e7d32',
    signYellow: '#f9a825',
    signOrange: '#ef6c00',
    signBrown: '#6d4c41',
    signWhite: '#ffffff',
    signBlack: '#1c1c1c'
};

export const darkColors = {
    // The other half of the same neutral: here the brand is the page's near-white
    // ink. It reads 12.02:1 on this background and 9.85:1 on a card, so it is
    // legal as words and as a glyph, and it carries its own label below.
    primary: '#cbd5e1',
    secondary: '#a78bfa',
    success: '#34d399',
    warning: '#fbbf24',
    // On a dark page the light red is the readable one: 6.45:1 against the
    // background. The plate a person presses goes the other way.
    danger: '#f87171',
    // `*Strong` is the answer to "what may I write words in?" and on this page
    // that is the light end of the ladder: 9.41:1, 11.71:1, 12.38:1 on the
    // background — all AA, and a step clearer than the signal tone above.
    dangerStrong: '#fca5a5',
    successStrong: '#6ee7b7',
    warningStrong: '#fcd34d',
    // `*Plate` is the fill with white words on it, and that has to go dark here:
    // 10.02:1, 9.11:1, 9.07:1. These are the tones that used to hide inside
    // `*Strong`, which is why a delete written in `dangerStrong` was invisible.
    dangerPlate: '#7f1d1d',
    successPlate: '#14532d',
    warningPlate: '#78350f',
    onDanger: '#ffffff',
    onPhoto: '#ffffff',
    infoStrong: '#93c5fd',
    infoPlate: '#1e40af',
    info: '#60a5fa',
    background: '#0f172a',
    surface: '#1e293b',
    text: '#f1f5f9',
    textSecondary: '#94a3b8',
    textDisabled: '#64748b',
    border: '#334155',
    overlay: 'rgba(0, 0, 0, 0.6)',
    shadow: 'rgba(0, 0, 0, 0.3)',
    // #cbd5e1 is a light fill: white on it is 1.48:1, so its words are the page's
    // own near-black and measure 13.40:1. The plate sits one step off the page
    // (1.18:1) and one very quiet step off a card (1.03:1), which is what a brand
    // with no hue costs: a tinted banner works on the background, and on a card
    // the mark is `colors.border` or the ink itself. Ink on the plate: 13.81:1,
    // secondary ink 5.90:1, the brand 10.19:1.
    onPrimary: '#09090b',
    primaryBg: '#252629',
    glass: 'rgba(30, 41, 59, 0.66)',
    glassBorder: 'rgba(226, 232, 240, 0.22)',
    error: '#f87171',
    errorBg: '#3b1113',
    successBg: '#0c2f22',
    warningBg: '#33230a',
    infoBg: '#12263c',
    divider: '#1e293b',
    card: '#1e293b',
    signRed: '#c62828',
    signBlue: '#1565c0',
    signGreen: '#2e7d32',
    signYellow: '#f9a825',
    signOrange: '#ef6c00',
    signBrown: '#6d4c41',
    signWhite: '#ffffff',
    signBlack: '#1c1c1c'
};

// Declaring a palette paints nothing by itself: every widget reads the
// framework's live `colors`, so the tokens have to be registered into it.
// Registration deliberately does not pick a theme — whether the app is dark is
// the reader's answer (`setTheme`, `toggleTheme`), not the designer's.
registerPalette('light', lightColors);
registerPalette('dark', darkColors);

// The palette above answers what a theme *is*; the accent layer is what the reader
// picks, and it owns exactly three tokens: `primary`, `onPrimary` and
// `primaryBg`. A new app opens on `neutral` — the same three values the palettes
// carry, so the two layers agree and nothing repaints a frame after boot.
//
// This app opens on `yellow`, the road-sign amber: it is the one hue the street
// already uses to say "attention", and it is not the red of a prohibition nor
// the blue of information. The reader can still move it on Preferences.
//
// `applyAccentPreference` is the app's verb, not the reader's: it paints only when
// nobody has chosen yet and writes no preference down, so the Preferences screen's
// `ThemePicker` opens with the amber square marked as the answer, and a hue
// picked on a previous visit still wins over this line. `setAccent` would answer
// for the reader and overwrite their choice on every load.
applyAccentPreference('yellow');
