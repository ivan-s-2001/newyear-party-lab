import { frames } from './RetroClimberFrames.js';

// Three original vector poses, printed with the same limited ink palette as the
// cover illustrations. Recolour the red textile only: polar shadows, skin and
// scarf stay consistent, while each player's coat remains distinguishable.
function coatInk(source: string, color: string): string {
  const r = Number.parseInt(source.slice(1,3),16);
  const g = Number.parseInt(source.slice(3,5),16);
  const b = Number.parseInt(source.slice(5,7),16);
  if (!(r > g * 1.4 && r > b * 1.45 && g < 105 && r > 110)) return source;
  const base = [1,3,5].map(i => Number.parseInt(color.slice(i,i+2),16));
  const depth = Math.max(.60,Math.min(1.05,r/193));
  return '#' + base.map((v,i)=>Math.round(Math.min(255,v*depth+[24,56,72][i]*(1-Math.min(1,depth)))).toString(16).padStart(2,'0')).join('');
}
export function climberArt(color: string): string {
  return `<svg viewBox="0 0 350 350" class="tr-climber" aria-hidden="true" xmlns="http://www.w3.org/2000/svg">${frames.map((frame,i)=>`<g class="tr-print-pose tr-print-pose-${i}">${frame.replace(/#[0-9A-Fa-f]{6}/g,ink=>coatInk(ink,color))}</g>`).join('')}</svg>`;
}
