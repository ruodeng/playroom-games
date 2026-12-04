import { ARCADE_GAMES } from './arcade-games.js';
import { MONOPOLY_GAME } from './monopoly-ui.js';
import { PUZZLE_GAMES } from './puzzle-pack.js';
import { ACTION_GAMES } from './action-pack.js';
import { BOARD_GAMES } from './board-pack.js';
import { CLASSIC_GAMES } from './classic-pack.js';
import { EXPANSION_GAMES } from './expansion-catalog.js';
import { renderCover } from './game-art.js';

const builtInGames = [
  {
    id: 'gomoku', name: '五子棋', number: '001', category: '经典棋类', filter: 'strategy',
    description: '黑白之间，来一场思维的散步。', detail: '人机对战', symbol: 'stones', viewId: 'game-view',
  },
  {
    id: 'snake', name: '贪吃蛇', number: '002', category: '休闲街机', filter: 'arcade',
    description: '吃掉小点心，把快乐变长一点。', detail: '单人挑战 · 三档速度', symbol: 'snake', viewId: 'snake-view',
  },
  {
    id: 'tetris', name: '俄罗斯方块', number: '003', category: '益智街机', filter: 'puzzle',
    description: '转个方向，总有合适的位置。', detail: '单人挑战 · 消行升级', symbol: 'tetris', viewId: 'tetris-view',
  },
];

const navIcons = { monopoly: '⌂', merge: '2ⁿ', mines: '⚑', sudoku: '9', memory: '◇', breakout: '▤', tictactoe: '×', lights: '☼' };

export const EXTRA_GAMES = [...ARCADE_GAMES, MONOPOLY_GAME, ...PUZZLE_GAMES, ...ACTION_GAMES, ...BOARD_GAMES, ...CLASSIC_GAMES];
export const SITE_GAMES = [...builtInGames, ...EXTRA_GAMES, ...EXPANSION_GAMES];
const picks = ['gomoku', 'tetris', 'snake', 'sudoku', 'memory', 'breakout'].map(id => SITE_GAMES.find(game => game.id === id));

function feature(game) {
  return `<div class="pick-image">${renderCover(game.id)}</div><div class="pick-info"><p class="pick-label">${game.number} / ${game.category}</p><h2>${game.name}</h2><p>${game.detail}</p><a class="pick-play" href="/games/${game.id}" aria-label="开始游戏：${game.name}">开始游戏 <svg class="icon" aria-hidden="true"><use href="#icon-arrow"/></svg></a></div>`;
}

export function renderGamePicks() {
  return `<div class="pick-feature">${feature(picks[0])}</div><div class="pick-strip" role="group" aria-label="切换封面">${picks.map((game, i) => `<button type="button" data-pick="${game.id}" aria-pressed="${i === 0}">${renderCover(game.id, true)}<span>${game.name}</span></button>`).join('')}</div>`;
}

export function initGamePicks() {
  const section = document.querySelector('.library-picks');
  const ensureMounted = () => {
    if (!section.querySelector('.pick-feature') && !section.closest('[hidden]')) section.innerHTML = renderGamePicks();
  };
  ensureMounted();
  window.addEventListener('playroom:navigate', ensureMounted);
  section.addEventListener('click', event => {
    const button = event.target.closest('button[data-pick]');
    if (!button || button.getAttribute('aria-pressed') === 'true') return;
    const game = picks.find(item => item.id === button.dataset.pick);
    if (!game) return;
    section.querySelector('.pick-feature').innerHTML = feature(game);
    for (const item of section.querySelectorAll('[data-pick]')) item.setAttribute('aria-pressed', String(item === button));
  });
}

export function renderGameTypes() {
  return [...new Set([...EXPANSION_GAMES, ...SITE_GAMES].map(game => game.category))]
    .map(category => `<option value="${category}">${category}</option>`).join('');
}

export function renderGameNav(game, active = false) {
  const icon = game.symbol
    ? `<svg class="icon" aria-hidden="true"><use href="#icon-${game.symbol}"/></svg>`
    : `<span class="arcade-nav-icon" aria-hidden="true">${game.icon || navIcons[game.id] || '◉'}</span>`;
  return `<a class="nav-link${active ? ' active' : ''}" id="nav-${game.id}" href="/games/${game.id}" title="${game.name}" aria-label="${game.name}"${active ? ' aria-current="page"' : ''}>${icon}<span>${game.name}</span><span class="active-dot"></span></a>`;
}

export function renderGameCard(game) {
  const arrow = '<svg class="icon" aria-hidden="true"><use href="#icon-arrow"/></svg>';
  return `<a class="game-card" href="/games/${game.id}" data-category="${game.filter}" data-type="${game.category}" data-detail="${game.detail}" data-new="${Number(game.number) >= 33}"><div class="game-card-art" aria-hidden="true">${renderCover(game.id, true)}</div><div class="game-card-content"><span class="card-category">${game.category}</span><h2>${game.name}${arrow}</h2><p>${game.description}</p></div></a>`;
}

export function mountStaticViews() {
  for (const template of document.querySelectorAll('#inactive-views, #game-dialogs')) {
    template.replaceWith(template.content);
  }
}
