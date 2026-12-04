export const coverPath = id => `/assets/covers/${id}.webp`;

export function renderCover(id, lazy = false) {
  return `<img class="game-print" src="${coverPath(id)}" width="720" height="450" alt="" decoding="async"${lazy ? ' loading="lazy"' : ''}>`;
}
