/** Original cel-animation artwork, independent articulated vector layers. */
export const climberArt = (index: number) => {
  const dark = '#251f36';
  const accents = ['#e5af53','#dc6574','#f3ca6d','#f2d5a5','#fba77d','#b0d7dc','#ffc26c','#b3dcad'];
  const skin = ['#f5bc8d','#e3a06f','#edb78f','#d89b73','#f5c5a5','#d39168','#f2b78a','#eab087'][index%8];
  const accent = accents[index%8];
  const hair = ['#3d2830','#82533c','#3c3338','#743c33','#b37e3c','#472e39','#5c4340','#3d2935'][index%8];
  return `<svg viewBox="0 0 174 158" class="tr-climber" aria-hidden="true" xmlns="http://www.w3.org/2000/svg">
    <g class="tr-snow-puffs" fill="#d5e8ff"><path d="M17 133q-10 4-14 0t10-7l19-4Z"/><path d="M38 145q-18 7-20 1t18-5l21-3Z"/></g>
    <g class="tr-leg-back" stroke="${dark}" stroke-width="4" stroke-linejoin="round"><path d="M82 89q14-2 23 7l-6 28-21 17-17-10 19-16-5-16Z" fill="#372e47"/><path d="M72 130l12 9-2 7-28 4-6-4 4-8Z" fill="#5b4144"/><path d="M59 141l13-4" stroke="#f2d7ac" stroke-width="2"/></g>
    <g class="tr-arm-back" stroke="${dark}" stroke-width="4" stroke-linejoin="round"><path d="M104 60q20-1 27 9l8-6 12 10-17 16q-12 8-29-4l-12-11Z" fill="var(--tr-color)"/><path d="M139 61q8-11 13-7l8 5-2 12-10 4-8-5Z" fill="${accent}"/><path d="M154 64l15-19m-6 15 7-6" stroke-linecap="round"/></g>
    <path d="M59 60q-12 0-19 18l-7 26 18 10 16-6 13-38Z" fill="#8b6b66" stroke="${dark}" stroke-width="4"/><path d="M47 81q-8 12-8 23l10 3" fill="none" stroke="#b88a77" stroke-width="3" stroke-linecap="round"/>
    <g class="tr-leg-front" stroke="${dark}" stroke-width="4" stroke-linejoin="round"><path d="M75 91q17-2 23 9l-5 17 20 9-5 16-32-12q-8-3-7-13Z" fill="#47405a"/><path d="M104 125l16 5 6 8-2 7-22 4-4-7 9-5Z" fill="#735251"/><path d="M107 141l14-4" stroke="#efcfa7" stroke-width="2"/></g>
    <path d="M63 64q14-19 36-16 21 3 26 23l-18 31q-17 6-43 0l-9-18Z" fill="var(--tr-color)" stroke="${dark}" stroke-width="4.5" stroke-linejoin="round"/>
    <path d="M67 70q11-14 23-16l-6 42-17-3-5-10Z" fill="#fff" opacity=".15"/><path d="M100 60l-18 40m33-20-20 2-3 9 17 2" fill="none" stroke="${dark}" stroke-width="3" stroke-linecap="round"/>
    <g class="tr-head" stroke="${dark}" stroke-width="4.1" stroke-linejoin="round"><path d="M91 27q15-18 36-11 13 3 14 17l-2 8 8 7-5 6-9 1q-2 9-11 11l-20-7-11-18Z" fill="${skin}"/><path d="M93 35q-8 4-3 13 4 5 11 2l1-9" fill="${skin}"/><path d="M120 32q5-6 12-2m-7 14 4 2" fill="none" stroke="${dark}" stroke-width="3" stroke-linecap="round"/><path d="M126 53q6 4 11-1" fill="none" stroke="${dark}" stroke-width="2.3" stroke-linecap="round"/>
    ${index%4===0||index%4===2?`<path d="M106 47q6 5 12 8l8 1 11-4q-3 14-13 15l-16-5Z" fill="${hair}"/>`:`<path d="M100 27q-11 7-11 16-3 8-12 10 12 2 21-1 5-7 5-14Z" fill="${hair}"/>`}
    <path d="M89 30Q83 14 101 7q22-7 36 11l4 14-8 4-12-9-32 10Z" fill="var(--tr-color)"/><path d="M89 30l34-12 17 10-1 8-16-6-32 9Z" fill="${accent}"/><path d="M106 8l-1-4m6 5 5-5" stroke-width="3" stroke-linecap="round"/>
    </g>
    <g class="tr-scarf" stroke="${dark}" stroke-width="3.5" stroke-linejoin="round"><path d="M93 55q16 4 35 6l-7 9-33-4Z" fill="${accent}"/><path d="M92 59q-13-4-34 2L38 53l2 11 16 6 28-3Z" fill="${accent}"/><path d="M46 59l-5 4m15-3-4 7" stroke-width="2"/></g>
    <g class="tr-arm-front" stroke="${dark}" stroke-width="4" stroke-linejoin="round"><path d="M76 71q9-9 18-3l11 12 17-13 13 12-24 23q-9 5-17-1L72 85Z" fill="var(--tr-color)"/><path d="M118 70l6-8 11 3 4 8-7 10-10-4Z" fill="${accent}"/><path d="M131 76l22-24m-10 7 11 4" fill="none" stroke-linecap="round"/><path d="M80 76l12 8" stroke="#fff" opacity=".35" stroke-width="2.8" stroke-linecap="round"/></g>
  </svg>`;
};
