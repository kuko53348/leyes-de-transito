// src/data/index.js
// The app's database, assembled once: the reader screens and the game both read
// from here, so a chapter is never half-known by one screen and half by another.
import { cap1 } from './chapters/cap1.js';
import { cap2 } from './chapters/cap2.js';
import { cap3 } from './chapters/cap3.js';
import { cap4 } from './chapters/cap4.js';
import { cap5 } from './chapters/cap5.js';
import { cap6 } from './chapters/cap6.js';
import { cap7 } from './chapters/cap7.js';
import { cap8 } from './chapters/cap8.js';
import { cap9 } from './chapters/cap9.js';

import { quizCap1 } from './quiz/qcap1.js';
import { quizCap2 } from './quiz/qcap2.js';
import { quizCap3 } from './quiz/qcap3.js';
import { quizCap4 } from './quiz/qcap4.js';
import { quizCap5 } from './quiz/qcap5.js';
import { quizCap6 } from './quiz/qcap6.js';
import { quizCap7 } from './quiz/qcap7.js';
import { quizCap8 } from './quiz/qcap8.js';
import { quizCap9 } from './quiz/qcap9.js';

import { casosA } from './cases/casos-a.js';
import { casosB } from './cases/casos-b.js';
import { casosC } from './cases/casos-c.js';
import { casosD } from './cases/casos-d.js';
import { casosE } from './cases/casos-e.js';
import { casosF } from './cases/casos-f.js';

export const chapters = [cap1, cap2, cap3, cap4, cap5, cap6, cap7, cap8, cap9];
export const quizBanks = {
  cap1: quizCap1,
  cap2: quizCap2,
  cap3: quizCap3,
  cap4: quizCap4,
  cap5: quizCap5,
  cap6: quizCap6,
  cap7: quizCap7,
  cap8: quizCap8,
  cap9: quizCap9
};
export const allQuestions = chapters.flatMap((chapter) => quizBanks[chapter.id] || []);
export const cases = [...casosA, ...casosB, ...casosC, ...casosD, ...casosE, ...casosF];

export { signalFamilies, signals } from './signals.js';
export { glossary } from './glossary.js';
export { proceso } from './proceso.js';

export const getChapter = (id) => chapters.find((chapter) => chapter.id === id);
export const getCase = (id) => cases.find((item) => item.id === id);
export const questionsFor = (id) => quizBanks[id] || [];
