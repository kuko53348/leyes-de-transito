// components/SignWidget.js
// The sign plate is a generated illustration, not tokens: each of the 187 signs
// has a faithful WebP under `assets/signs/<id>.webp` drawn to the Chilean norm,
// so the plate the student learns is the plate the exam shows, pixel for pixel.
import { Image } from 'flet-box';

export const SignWidget = ({ sign, size = 96 }) =>
    Image({
        src: `assets/signs/${sign.id}.webp`,
        alt: sign.name,
        width: size,
        height: size,
        fit: 'contain'
    });

export default SignWidget;
