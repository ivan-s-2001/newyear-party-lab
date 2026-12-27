export const hostStyle = `
.tr-stage {
  --tr-ink: #18243c;
  --tr-paper: #ffefd5;
  --tr-lanes: 1;
  --tr-labels-width: 90%;
  position: absolute;
  inset: 0;
  isolation: isolate;
  overflow: hidden;
  color: var(--tr-ink);
  background: url('/tap-race/winter-mountain.svg') center / cover no-repeat,
    linear-gradient(153deg, #ffdbab 0%, #f5e4d5 27%, #b4cddd 55%, #65878c 100%);
  font: 650 1rem/1.28 'Trebuchet MS', 'Segoe UI', sans-serif;
}
.tr-stage *, .tr-stage *::before, .tr-stage *::after { box-sizing: border-box; }
.tr-stage [hidden] { display: none; }
.tr-canvas { position: absolute; inset: 0; display: block; width: 100%; height: 100%; }
.tr-stage:not([data-renderer='3d']) .tr-canvas { visibility: hidden; }
.tr-stage[data-renderer='3d'] .tr-fallback { display: none; }
.tr-heading { position: absolute; inset: clamp(10px, 1.7vh, 28px) 5% auto; text-align: center; }
.tr-heading h1, .tr-heading p, .tr-result h2, .tr-result h3, .tr-result p { margin: 0; }
.tr-heading h1 {
  overflow-wrap: anywhere;
  font: 900 clamp(29px, min(6.15vw, 9.5vh), 116px)/0.99 system-ui, sans-serif;
  letter-spacing: -0.069em;
  text-wrap: balance;
  text-shadow: 0 2px 10px #fff2d9aa;
}
.tr-heading p {
  margin-top: clamp(3px, 0.65vh, 10px);
  font-size: clamp(13px, min(2.25vw, 3.65vh), 42px);
  font-weight: 800;
  text-shadow: 0 1px 7px #fff0d8, 0 0 16px #fff8ed;
}
.tr-labels, .tr-fallback-lanes {
  position: absolute;
  left: 50%;
  width: var(--tr-labels-width);
  transform: translateX(-50%);
  display: grid;
  grid-template-columns: repeat(var(--tr-lanes), minmax(0, 1fr));
  margin: 0;
  padding: 0;
  list-style: none;
}
.tr-labels { bottom: clamp(9px, 3.05vh, 36px); }
.tr-label {
  justify-self: center;
  min-width: 0;
  max-width: calc(100% - 8px);
  display: flex;
  align-items: center;
  justify-content: center;
  gap: clamp(4px, 0.6vw, 11px);
  padding: clamp(6px, 1.25vh, 14px) clamp(7px, 1.05vw, 20px);
  border: 1px solid #fff6e2;
  border-radius: clamp(8px, 1vw, 18px);
  background: var(--tr-paper);
  box-shadow: 0 4px 1px #4a35234a, 0 9px 18px #30231944;
  font-size: clamp(12px, min(1.55vw, 2.8vh), 30px);
  white-space: nowrap;
}
.tr-label::before {
  content: '';
  flex: none;
  width: 0.76em;
  height: 0.76em;
  border-radius: 50%;
  background: var(--tr-color);
  box-shadow: inset 0 -1px 2px #2b20382b;
}
.tr-label strong, .tr-result-name { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.tr-count { flex: none; color: #58463b; font-weight: 800; font-variant-numeric: tabular-nums; }
.tr-label[data-winner='true'] { outline: 3px solid var(--tr-color); outline-offset: 2px; }

.tr-fallback {
  position: absolute;
  inset: 24% 0 13%;
  border-radius: 24px 42px 12px 14px;
  background: repeating-linear-gradient(6deg, #9f6a46, #b77b52 12%, #c58a61 16%, #bc8058 30%);
  box-shadow: 0 12px 0 #8b773e, 0 24px 0 #845837;
}
.tr-fallback::before {
  content: '';
  position: absolute;
  inset: 0 0 auto;
  height: clamp(9px, 2.4vh, 26px);
  border-radius: inherit;
  background: repeating-conic-gradient(#fff2d1 0% 25%, #d86e34 0% 50%) 50% / 28px 100%;
}
.tr-fallback-lanes { inset-block: 0; }
.tr-fallback-lane {
  position: relative;
  justify-self: center;
  height: 100%;
  width: min(48%, 82px);
  border-inline: clamp(4px, 0.7vw, 11px) solid #d8984d;
  border-radius: 4px;
  background: repeating-linear-gradient(transparent 0 7%, #e1a25d 7% 9%);
  box-shadow: 2px 0 5px #573217a6, inset 2px 0 5px #57321770;
}
.tr-fallback-racer {
  position: absolute;
  bottom: var(--tr-progress);
  left: 50%;
  width: clamp(12px, 3vw, 48px);
  aspect-ratio: 1;
  transform: translate(-50%, 20%);
  border: 3px solid #fff4dc;
  border-radius: 50%;
  background: var(--tr-color);
  box-shadow: 2px 4px 8px #4b292f83;
  transition: bottom 110ms ease-out;
}


/* Vector climbing screen. Actual tap counts move the character; each tap changes
   the two-frame limb pose, while the position eases between rungs. */
.tr-stage[data-renderer="fallback"] .tr-heading{color:#fff0d2;text-shadow:0 3px 0 #18283d}
.tr-stage[data-renderer="fallback"] .tr-heading h1,.tr-stage[data-renderer="fallback"] .tr-heading p{text-shadow:0 3px 0 #21344d}
.tr-stage[data-renderer="fallback"] .tr-fallback{inset:23% 0 15%;border-radius:0;background:linear-gradient(180deg,#24486955,#7da2b855);box-shadow:none;border-block:2px solid #d9e8e4a0}
.tr-stage[data-renderer="fallback"] .tr-fallback::before{height:9px;border-radius:0;background:repeating-linear-gradient(90deg,#f3d9a1 0 24px,#64859c 24px 48px);box-shadow:0 -4px 14px #f4c76d66}
.tr-fallback-lane{width:clamp(28px,6.6vw,112px);border-inline:7px solid #aeb9bc;border-radius:3px;box-shadow:inset 4px 0 0 #456a80,4px 0 0 #263b4f44;background:repeating-linear-gradient(0deg,#b8cad200 0 30px,#dbe6e3 30px 37px,#587587 37px 40px);opacity:1}
.tr-fallback-racer{width:clamp(47px,7vw,122px);aspect-ratio:110/126;transform:translate(-50%,15%);border:0;border-radius:0;background:none;box-shadow:none;transition:bottom .12s cubic-bezier(.13,.75,.22,1);z-index:3;filter:drop-shadow(3px 5px 0 #17334e55)}
.tr-climber{width:100%;height:100%;overflow:visible}
.tr-limb{transition:transform .09s ease-out}
.tr-arm-back{transform-origin:61px 49px}.tr-arm-front{transform-origin:38px 52px}
.tr-leg-back{transform-origin:56px 77px}.tr-leg-front{transform-origin:47px 76px}
.tr-fallback-racer[data-pose="1"] .tr-arm-back{transform:rotate(-25deg)}
.tr-fallback-racer[data-pose="1"] .tr-arm-front{transform:rotate(22deg)}
.tr-fallback-racer[data-pose="1"] .tr-leg-back{transform:rotate(17deg)}
.tr-fallback-racer[data-pose="1"] .tr-leg-front{transform:rotate(-19deg)}
.tr-fallback-racer[data-winner="true"]{filter:drop-shadow(0 0 10px #f9d99a)}
.tr-fallback-racer[data-winner="true"] .tr-arm-front{transform:rotate(-34deg)}
.tr-fallback-racer[data-winner="true"] .tr-arm-back{transform:rotate(28deg)}
.tr-label{border-radius:5px;border:0;box-shadow:0 4px 0 #25485d55;background:#fff0d2}
@media (prefers-reduced-motion:reduce){.tr-limb,.tr-fallback-racer{transition:none!important}}

.tr-fallback-lane::before{content:"";position:absolute;left:50%;top:-23px;transform:translateX(-50%);width:clamp(22px,3.8vw,54px);aspect-ratio:1;background:#f6cb75;clip-path:polygon(50% 0,62% 35%,100% 39%,71% 64%,80% 100%,50% 80%,20% 100%,29% 64%,0 39%,38% 35%);filter:drop-shadow(0 0 7px #f6bf66);z-index:2}
.tr-fallback-lane:has([data-winner="true"])::before{background:#fff0af;animation:starCelebrate .7s ease-out both}
@keyframes starCelebrate{0%{transform:translateX(-50%) scale(.8) rotate(-8deg)}50%{transform:translateX(-50%) scale(1.35) rotate(7deg)}100%{transform:translateX(-50%) scale(1.1) rotate(0)}}
@media (prefers-reduced-motion:reduce){.tr-fallback-lane::before{animation:none!important}}
.tr-results {
  position: absolute;
  inset: 0;
  display: grid;
  place-items: center;
  padding: 14px;
  background: #36272054;
}
.tr-result {
  width: min(100%, 36rem);
  max-height: 100%;
  overflow: auto;
  padding: clamp(16px, 3.5vh, 38px) clamp(18px, 3.7vw, 42px);
  border: 1px solid #fff6e2;
  border-radius: clamp(14px, 2vw, 28px);
  background: #fff1dbf5;
  box-shadow: 0 14px 60px #39281870;
}
.tr-result h2 { font: 900 clamp(24px, 5vh, 52px)/1.05 system-ui, sans-serif; letter-spacing: -0.055em; }
.tr-result p { margin-top: 7px; }
.tr-result h3 { margin-top: clamp(11px, 2.3vh, 24px); font-size: clamp(12px, 2.4vh, 20px); }
.tr-result ol { margin: 4px 0 10px; padding: 0; list-style: none; }
.tr-result li {
  display: grid;
  grid-template-columns: 1.6rem minmax(0, 1fr) 3rem 3rem;
  align-items: baseline;
  gap: 0.35rem;
  padding-block: clamp(3px, 0.72vh, 9px);
  border-bottom: 1px solid #7453302e;
  font-variant-numeric: tabular-nums;
}
.tr-result-rank, .tr-result-delta, .tr-result-next { color: #715637; }
.tr-result-delta, .tr-result-total { text-align: right; }
.tr-result-next { font-size: 0.91em; }
@media (max-width: 720px) {
  .tr-label { column-gap: 3px; row-gap: 1px; flex-wrap: wrap; padding-inline: 4px; }
  .tr-label strong { max-width: calc(100% - 14px); }
  .tr-count { font-size: 0.88em; }
}
@media (prefers-reduced-motion: reduce) { .tr-fallback-racer { transition: none; } }

/* Cel art exploration: the course becomes one continuous snowy field, rather
   than a panel with metal ladders. Each route keeps an equal travel distance. */
.tr-stage[data-renderer="fallback"]{background:#241c3d url('/tap-race/winter-mountain.svg') center/cover no-repeat;color:#27213a}
.tr-stage[data-renderer="fallback"] .tr-heading{inset:4% 5% auto;text-align:left;max-width:83%;color:#fff2ce;transform:rotate(-2deg);transform-origin:top left}
.tr-stage[data-renderer="fallback"] .tr-heading h1{font-family:Impact,'Arial Black','Segoe UI',sans-serif;font-weight:950;letter-spacing:-.02em;text-transform:uppercase;font-size:clamp(34px,min(7.5vw,10vh),128px);line-height:1;text-shadow:4px 5px 0 #251e3d}
.tr-stage[data-renderer="fallback"] .tr-heading p{display:inline-block;font-size:clamp(15px,min(2.45vw,3vh),32px);font-weight:850;margin:.25em 0 0;padding:.22em .55em;background:#ffc75a;color:#28213a;transform:rotate(1deg);text-shadow:none;box-shadow:4px 4px 0 #28213a;clip-path:polygon(0 3%,100% 0,97% 98%,2% 100%)}
.tr-stage[data-renderer="fallback"] .tr-fallback{inset:21% 6% 6% 14%;background:none;border:0;box-shadow:none;overflow:visible}
.tr-stage[data-renderer="fallback"] .tr-fallback::before{display:none}
.tr-fallback-lanes{inset:0;left:0;transform:none;width:100%;height:100%;grid-template-columns:1fr;grid-template-rows:repeat(var(--tr-lanes),minmax(0,1fr));gap:0;align-items:center}
.tr-fallback-lane{height:100%;width:100%;justify-self:stretch;border:0;box-shadow:none;border-radius:0;background:none;transform:rotate(-3deg);transform-origin:50% 50%;position:relative}
.tr-fallback-lane::after{content:'';position:absolute;inset:auto 0 2% 0;height:4px;background:repeating-linear-gradient(90deg, #34315377 0 13px,transparent 13px 22px);transform:skewX(-25deg);z-index:0}
.tr-fallback-lane::before{top:auto;bottom:-4%;left:98%;width:clamp(20px,3vw,42px);transform:translateX(-50%) rotate(9deg);background:#f9b649;filter:drop-shadow(2px 3px 0 #28233c)}
.tr-fallback-racer{bottom:0;left:var(--tr-progress);width:clamp(62px,calc(113vh / var(--tr-lanes)),166px);height:116%;aspect-ratio:auto;transform:translate(-12%,13%);display:flex;align-items:flex-end;justify-content:center;filter:drop-shadow(2px 2px 0 #24203c55);transition:left .135s cubic-bezier(.15,.8,.2,1);z-index:3;--tr-progress:0%}
.tr-climber{width:100%;height:100%;overflow:visible}
.tr-arm-back,.tr-arm-front,.tr-leg-front,.tr-leg-back,.tr-scarf,.tr-head{transition:transform .1s ease-out;transform-box:view-box}
.tr-arm-back{transform-origin:104px 61px}.tr-arm-front{transform-origin:82px 73px}.tr-leg-front{transform-origin:80px 97px}.tr-leg-back{transform-origin:88px 96px}.tr-scarf{transform-origin:99px 61px}.tr-head{transform-origin:113px 60px}
.tr-fallback-racer[data-pose="1"] .tr-arm-back{transform:rotate(-8deg) translate(0,-1px)}
.tr-fallback-racer[data-pose="1"] .tr-arm-front{transform:rotate(12deg)}
.tr-fallback-racer[data-pose="1"] .tr-leg-back{transform:rotate(12deg)}
.tr-fallback-racer[data-pose="1"] .tr-leg-front{transform:rotate(-13deg)}
.tr-fallback-racer[data-pose="1"] .tr-scarf{transform:rotate(-5deg)}
.tr-fallback-racer[data-pose="1"] .tr-head{transform:rotate(-2deg)}
.tr-labels{top:21%;bottom:6%;left:3.5%;width:11%;transform:none;display:grid;grid-template-columns:1fr;grid-template-rows:repeat(var(--tr-lanes),minmax(0,1fr));align-items:center;gap:0}
.tr-label{justify-self:stretch;max-width:100%;background:#27213a;color:#fff4d6;display:grid;grid-template-columns:8px minmax(0,1fr);column-gap:.6em;row-gap:0;padding:.45em .65em;box-shadow:4px 4px 0 #28223855;border-radius:0;transform:rotate(-3deg);clip-path:polygon(0 3%,100% 0,97% 98%,0 100%);font-size:clamp(11px,min(1.45vw,2.4vh),26px)}
.tr-label::before{height:100%;width:6px;border-radius:0;grid-row:span 2;align-self:stretch;box-shadow:none}
.tr-label strong{max-width:100%;font-weight:900}.tr-count{color:#ffd468;font-size:.88em;grid-column:2;white-space:nowrap}
.tr-result{background:#fcf1d9;border:0;border-radius:0;box-shadow:8px 8px 0 #27213a;width:min(70%,49rem);transform:rotate(-1deg)}
.tr-results{background:#251d43b0;backdrop-filter:blur(4px)}
@media (prefers-reduced-motion:reduce){.tr-fallback-racer,.tr-arm-back,.tr-arm-front,.tr-leg-front,.tr-leg-back,.tr-scarf,.tr-head{transition:none!important}}

/* The approved direction: classic winter sport lithography. No cards in the
   race arena; names travel with characters, and all tracks have equal length. */
@font-face{font-family:WinterPoster;src:url('/newyear/fonts/oswald-bold.woff') format('woff');font-weight:700;font-display:swap}
.tr-stage[data-renderer="fallback"]{background:#183848 url('/tap-race/winter-mountain.svg') center/cover no-repeat;--tr-paper:#f1dcb3;--tr-ink:#183848}
.tr-stage[data-renderer="fallback"] .tr-heading{inset:5.5% 5% auto;max-width:84%;transform:rotate(-3deg);color:#fff1d2;z-index:5;pointer-events:none}
.tr-stage[data-renderer="fallback"] .tr-heading h1{font-family:WinterPoster,'Arial Narrow',sans-serif;font-weight:700;font-size:clamp(35px,min(7.5vw,11vh),140px);letter-spacing:.015em;text-shadow:3px 4px 0 #183848;line-height:1.04}
.tr-stage[data-renderer="fallback"] .tr-heading p{transform:rotate(0);background:#c13f2e;color:#fff1d2;box-shadow:none;padding:.2em .8em;clip-path:polygon(0 0,100% 1%,95% 100%,0 98%);font-family:WinterPoster,'Arial Narrow',sans-serif;font-size:clamp(14px,min(2.3vw,3vh),32px)}
.tr-stage[data-renderer="fallback"] .tr-fallback{inset:33% 10% 17% 5%;overflow:visible}
.tr-fallback-lanes{align-items:center;overflow:visible}
.tr-fallback-lane{height:100%;transform:rotate(-10deg);transform-origin:center;--tr-progress:0%;--tr-lane-start:0%;border:none;background:none;overflow:visible}
.tr-fallback-lane::after{left:var(--tr-lane-start);right:calc(23% - var(--tr-lane-start));height:3px;background:repeating-linear-gradient(90deg,#18384880 0 17px,transparent 17px 30px);bottom:5%;opacity:.64}
.tr-fallback-lane::before{left:calc(var(--tr-lane-start) + 77%);bottom:-1%;width:clamp(20px,3vw,48px);background:#c13f2e;filter:drop-shadow(2px 3px 0 #183848);z-index:1}
.tr-fallback-racer{width:clamp(72px,calc(145vh / var(--tr-lanes)),200px);height:120%;bottom:4%;left:calc(var(--tr-lane-start) + var(--tr-progress));transform:translate(-5%,14%) rotate(2deg);filter:drop-shadow(2px 2px 0 #18384830);z-index:3;--tr-progress:inherit}
.tr-labels{display:none}
.tr-fallback-lane .tr-label{position:absolute;left:calc(var(--tr-lane-start) + var(--tr-progress) + clamp(48px,8.5vw,120px));bottom:38%;transform:rotate(4deg);margin:0;max-width:clamp(64px,11vw,168px);display:flex;flex-direction:column;align-items:flex-start;justify-content:center;gap:0;clip-path:none;box-shadow:none;background:none;color:#183848;border-radius:0;font:700 clamp(13px,min(1.9vw,2.9vh),34px)/1.07 WinterPoster,'Arial Narrow',sans-serif;padding:.2em .4em;z-index:4;white-space:nowrap;text-shadow:1px 1px 0 #fff1d2,-1px -1px 0 #fff1d2,1px -1px 0 #fff1d2,-1px 1px 0 #fff1d2;transition:left .135s cubic-bezier(.15,.8,.2,1)}
.tr-fallback-lane .tr-label::before{display:none}.tr-fallback-lane .tr-label::after{content:'';position:absolute;left:0;bottom:-4px;width:32px;height:2px;background:#c13f2e;transform:rotate(-9deg);transform-origin:left}
.tr-fallback-lane .tr-label strong{max-width:100%;text-overflow:ellipsis;overflow:hidden}.tr-fallback-lane .tr-count{color:#a73529;font:700 .95em/1.05 WinterPoster,sans-serif}
.tr-result{background:#f1dcb3;border-radius:0;box-shadow:8px 8px 0 #c13f2e;transform:rotate(-1deg);color:#183848;border:0}
.tr-result h2,.tr-result h3{font-family:WinterPoster,'Arial Narrow',sans-serif;letter-spacing:0;text-transform:uppercase}.tr-results{background:#183848bf;backdrop-filter:blur(3px)}
@media (prefers-reduced-motion:reduce){.tr-fallback-lane .tr-label{transition:none!important}}

.tr-print-pose{display:none}.tr-print-pose-0{display:inline}
.tr-fallback-racer[data-pose="1"] .tr-print-pose-0{display:none}
.tr-fallback-racer[data-pose="1"] .tr-print-pose-1{display:inline}
.tr-fallback-racer[data-winner="true"] .tr-print-pose-0,.tr-fallback-racer[data-winner="true"] .tr-print-pose-1{display:none}
.tr-fallback-racer[data-winner="true"] .tr-print-pose-2{display:inline}
.tr-fallback-racer{width:clamp(85px,calc(168vh / var(--tr-lanes)),220px);height:min(155%,220px);filter:none;transform:translate(-5%,12%) rotate(2deg)}
.tr-fallback-racer[data-winner="true"]{filter:drop-shadow(1px 3px 0 #e5b54d)}
`;
