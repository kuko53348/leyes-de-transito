// services/progress.js
// One source of truth for what the reader has learned. Every screen reads the
// same object, every award goes through `award()`, and every mutation bumps a
// state key so the shell repaints with the new numbers.
import { useState, saveData, getDataSync } from 'flet-box';

const KEY = 'elconductor:progress:v2';

export const LEVELS = [
    { min: 0, name: 'Aprendiz', icon: 'school' },
    { min: 120, name: 'Novato al volante', icon: 'directions_car' },
    { min: 300, name: 'Conductor atento', icon: 'visibility' },
    { min: 600, name: 'Conductor seguro', icon: 'verified_user' },
    { min: 1000, name: 'Experto en normas', icon: 'gavel' },
    { min: 1600, name: 'Maestro del volante', icon: 'workspace_premium' },
    { min: 2400, name: 'Leyenda del camino', icon: 'military_tech' }
];

export const ACHIEVEMENTS = [
    { id: 'primer-paso', title: 'Primer paso', detail: 'Responde tu primera pregunta.', icon: 'flag' },
    { id: 'racha-5', title: 'Racha de 5', detail: 'Acierta 5 preguntas seguidas en una ronda.', icon: 'bolt' },
    { id: 'racha-10', title: 'Imparable', detail: 'Acierta 10 preguntas seguidas en una ronda.', icon: 'local_fire_department' },
    { id: 'capitulo-1', title: 'Primer capítulo', detail: 'Termina las preguntas de un capítulo.', icon: 'menu_book' },
    { id: 'libro-3', title: 'Tres capítulos', detail: 'Termina tres capítulos del libro.', icon: 'auto_stories' },
    { id: 'libro-9', title: 'Libro completo', detail: 'Termina los nueve capítulos.', icon: 'workspace_premium' },
    { id: 'casos-3', title: 'Ojo clínico', detail: 'Resuelve tres casos reales.', icon: 'psychology' },
    { id: 'senales-20', title: 'Lector de señales', detail: 'Domina 20 señales de tránsito.', icon: 'traffic' },
    { id: 'examen-ok', title: 'Aprobado', detail: 'Aprueba un simulacro de examen.', icon: 'verified' },
    { id: 'perfecto', title: 'Sin errores', detail: 'Completa una ronda con todas las respuestas correctas.', icon: 'grade' },
    { id: 'constante-3', title: 'Constante', detail: 'Vuelve tres días seguidos.', icon: 'event_available' },
    { id: 'nivel-5', title: 'Experto en normas', detail: 'Alcanza el nivel 5.', icon: 'military_tech' }
];

const today = () => {
    const now = new Date();
    return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')}`;
};

const yesterday = () => {
    const day = new Date();
    day.setDate(day.getDate() - 1);
    return `${day.getFullYear()}-${String(day.getMonth() + 1).padStart(2, '0')}-${String(day.getDate()).padStart(2, '0')}`;
};

const blank = () => ({
    xp: 0,
    streak: { count: 0, last: null },
    chapters: {},
    cases: {},
    signs: {},
    games: { rounds: [], answered: 0, correct: 0, bestCombo: 0 },
    exams: [],
    achievements: {},
    last: null
});

const load = () => {
    try {
        const stored = getDataSync(KEY);
        return stored ? { ...blank(), ...stored } : blank();
    } catch (error) {
        return blank();
    }
};

let state = load();
const [, bumpVersion] = useState('progress:version', 0);

const persist = () => {
    try {
        saveData(KEY, state);
    } catch (error) {
        // A full or private store only costs the memory, never the session.
    }
    bumpVersion((value) => value + 1);
};

// Reading this in a screen makes the app repaint when anything below changes.
export const useProgress = () => {
    useState('progress:version', 0);
    return state;
};

export const getProgress = () => state;

export const levelFor = (xp) => {
    let index = 0;
    LEVELS.forEach((level, position) => {
        if (xp >= level.min) index = position;
    });
    return { ...LEVELS[index], index: index + 1, next: LEVELS[index + 1] || null };
};

export const levelProgress = (xp) => {
    const level = levelFor(xp);
    if (!level.next) return 100;
    return Math.round(((xp - level.min) / (level.next.min - level.min)) * 100);
};

const unlock = () => {
    const xp = state.xp;
    const doneChapters = Object.values(state.chapters).filter((entry) => entry.done).length;
    const solvedCases = Object.values(state.cases).filter((entry) => entry.solved).length;
    const mastered = Object.values(state.signs).filter((entry) => (entry.correct || 0) >= 3).length;
    const answered = state.games.answered;
    const conditions = {
        'primer-paso': answered >= 1,
        'racha-5': state.games.bestCombo >= 5,
        'racha-10': state.games.bestCombo >= 10,
        'capitulo-1': doneChapters >= 1,
        'libro-3': doneChapters >= 3,
        'libro-9': doneChapters >= 9,
        'casos-3': solvedCases >= 3,
        'senales-20': mastered >= 20,
        'examen-ok': state.exams.some((exam) => exam.passed),
        'perfecto': state.games.rounds.some((round) => round.total >= 5 && round.correct === round.total),
        'constante-3': state.streak.count >= 3,
        'nivel-5': xp >= LEVELS[4].min
    };
    const unlocked = [];
    Object.entries(conditions).forEach(([id, met]) => {
        if (met && !state.achievements[id]) {
            state.achievements[id] = today();
            unlocked.push(id);
        }
    });
    return unlocked;
};

const award = (points) => {
    state.xp += Math.max(0, Math.round(points));
};

export const touchDaily = () => {
    const day = today();
    if (state.streak.last === day) return 0;
    const continuing = state.streak.last === yesterday();
    state.streak.count = continuing ? state.streak.count + 1 : 1;
    state.streak.last = day;
    const bonus = 10 + Math.min(state.streak.count, 7) * 5;
    award(bonus);
    const unlocked = unlock();
    persist();
    return { bonus, unlocked };
};

export const addXp = (points) => {
    award(points);
    unlock();
    persist();
};

export const recordAnswer = ({ correct }) => {
    state.games.answered += 1;
    if (correct) state.games.correct += 1;
    award(correct ? 5 : 1);
    unlock();
    persist();
};

export const recordGameRound = ({ mode, correct, total, bestCombo }) => {
    state.games.bestCombo = Math.max(state.games.bestCombo, bestCombo);
    state.games.rounds.push({ mode, correct, total, date: today() });
    state.games.rounds = state.games.rounds.slice(-30);
    const unlocked = unlock();
    persist();
    return unlocked;
};

export const recordExam = ({ correct, total }) => {
    const passed = correct / total >= 0.8;
    state.exams.push({ date: today(), correct, total, passed });
    state.exams = state.exams.slice(-20);
    award(30 + (passed ? 70 : 0));
    const unlocked = unlock();
    persist();
    return { passed, unlocked };
};

export const chapterState = (chapterId) => state.chapters[chapterId] || { answered: {}, done: false, score: null };

export const setChapterAnswer = (chapterId, index, choice) => {
    const entry = state.chapters[chapterId] || { answered: {}, done: false, score: null };
    entry.answered = { ...entry.answered, [index]: choice };
    state.chapters[chapterId] = entry;
    persist();
};

export const finishChapter = (chapterId, questions) => {
    const entry = state.chapters[chapterId] || { answered: {}, done: false, score: null };
    const correct = questions.reduce((sum, question, index) => sum + (entry.answered[index] === question.correct ? 1 : 0), 0);
    const already = entry.done;
    entry.done = true;
    entry.score = { correct, total: questions.length };
    state.chapters[chapterId] = entry;
    if (!already) award(30 + correct * 10);
    state.last = { route: `/libro/${chapterId}`, label: `Capítulo ${chapterId.slice(3)}: preguntas` };
    const unlocked = unlock();
    persist();
    return { correct, total: questions.length, unlocked, bonus: already ? 0 : 30 + correct * 10 };
};

export const markCase = ({ caseId, solved }) => {
    const entry = state.cases[caseId] || { solved: false, attempts: 0 };
    const firstTime = !entry.solved && solved;
    entry.attempts += 1;
    if (solved) entry.solved = true;
    state.cases[caseId] = entry;
    state.last = { route: `/casos/${caseId}`, label: 'Caso real' };
    if (firstTime) award(25);
    const unlocked = unlock();
    persist();
    return { firstTime, unlocked, xp: firstTime ? 25 : 0 };
};

export const recordSign = ({ signId, correct }) => {
    const entry = state.signs[signId] || { seen: 0, correct: 0, wrong: 0 };
    entry.seen += 1;
    if (correct) entry.correct += 1;
    else entry.wrong += 1;
    state.signs[signId] = entry;
    award(correct ? 5 : 1);
    const unlocked = unlock();
    persist();
    return { unlocked, xp: correct ? 5 : 1, mastered: entry.correct >= 3 };
};

export const signsStats = () => {
    const entries = Object.values(state.signs);
    const seen = entries.filter((entry) => entry.seen > 0).length;
    const mastered = entries.filter((entry) => entry.correct >= 3).length;
    const correct = entries.reduce((sum, entry) => sum + entry.correct, 0);
    const wrong = entries.reduce((sum, entry) => sum + entry.wrong, 0);
    return { seen, mastered, correct, wrong };
};

export const chapterSummary = () => {
    const done = Object.values(state.chapters).filter((entry) => entry.done);
    const correct = done.reduce((sum, entry) => sum + (entry.score?.correct || 0), 0);
    const total = done.reduce((sum, entry) => sum + (entry.score?.total || 0), 0);
    return { done: done.length, correct, total };
};

export const caseSummary = () => {
    const solved = Object.values(state.cases).filter((entry) => entry.solved).length;
    return { solved };
};

export const setLast = (route, label) => {
    state.last = { route, label };
    persist();
};

export const resetProgress = () => {
    state = blank();
    persist();
};
