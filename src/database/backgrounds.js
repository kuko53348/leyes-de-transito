// database/backgrounds.js
// The wallpaper behind every screen: the traffic-law icon sheet (cars, lights,
// signs, the license, the flag), blurred and at 5% alpha, so it is noticed just
// barely and never competes with the text. The file is baked that way on purpose
// (sharp: blur(8) then a 0.05 alpha over wallpaper-traffic.jpg).

// The ?v= is the cache key of the service worker (static assets are
// cache-first): bump it whenever the baked wallpaper changes.
export const backgroundPattern = () => 'url(./src/assets/wallpaper-traffic.png?v=2)';
