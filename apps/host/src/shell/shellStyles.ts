/**
 * The shell's stylesheet.
 *
 * Lobby and catalog live in the DOM rather than on the Phaser canvas. That is
 * not a cosmetic preference: the canvas is a fixed-size bitmap the browser
 * rescales to the screen, so everything drawn into it — text above all — arrives
 * softened. The same markup rendered by the browser is resolution-independent
 * and stays crisp at any display density.
 *
 * Colours come exclusively from the theme's custom properties, so a theme
 * switch is a variable update on the root element and never a re-render.
 */
const STYLE_ELEMENT_ID = "opl-shell-styles";

const css = `
.opl-rules-preview { padding: 12px 16px; border: 1px solid var(--line); border-radius: 12px; background: var(--surface); line-height: 1.5; }
.opl-rules-preview summary { cursor: pointer; font-weight: 700; padding: 6px 0; }
.opl-rules-preview h3 { margin: 16px 0 6px; }
.opl-rules-preview ul { margin: 0; padding-left: 22px; }
.opl-shell {
  position: fixed;
  inset: 0;
  display: grid;
  grid-template-columns: auto minmax(0, 1fr) auto;
  font-family: var(--font-body);
  color: var(--ink);
  background:
    radial-gradient(120% 90% at 12% -10%, color-mix(in srgb, var(--accent) 9%, transparent), transparent 60%),
    radial-gradient(100% 80% at 100% 110%, color-mix(in srgb, var(--amber) 12%, transparent), transparent 62%),
    var(--paper);
  -webkit-font-smoothing: antialiased;
  text-rendering: optimizeLegibility;
  overflow: hidden;
  z-index: 30;
}

.opl-shell[hidden] { display: none; }

.opl-shell *,
.opl-shell *::before,
.opl-shell *::after { box-sizing: border-box; }

/*
 * The button reset is wrapped in :where() so it carries no specificity of its
 * own. Written as a plain descendant selector it outranks every single-class
 * component rule below and silently strips their background, border and shadow
 * — which is exactly what it did until a screenshot showed the tiles had no
 * card edges at all.
 */
.opl-shell :where(button) {
  font: inherit;
  color: inherit;
  cursor: pointer;
  border: none;
  background: none;
  touch-action: manipulation;
}

.opl-shell :focus-visible {
  outline: 3px solid var(--accent-strong);
  outline-offset: 2px;
  box-shadow: none;
}

/* ---------- left dock ---------- */

.opl-dock {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 10px;
  width: 76px;
  padding: 20px 0;
  background: var(--surface);
  border-right: 1px solid var(--line);
}

.opl-brand {
  display: grid;
  place-items: center;
  width: 44px;
  height: 44px;
  border-radius: 13px;
  background: var(--accent);
  color: var(--on-accent);
  font-family: var(--font-display);
  font-size: 14px;
  letter-spacing: 0.5px;
}

.opl-dock-rule {
  width: 26px;
  height: 1px;
  background: var(--line);
  margin: 4px 0;
}

.opl-dock-spacer { flex: 1; }

.opl-dock-button {
  display: grid;
  place-items: center;
  width: 44px;
  height: 44px;
  border-radius: 13px;
  color: var(--muted);
  transition: background 150ms ease, color 150ms ease, transform 150ms ease;
}

.opl-dock-button:hover {
  background: var(--surface-muted);
  color: var(--ink);
  transform: translateY(-1px);
}

.opl-dock-button[aria-pressed="true"] {
  background: var(--accent-soft);
  color: var(--accent-strong);
}

/* ---------- centre column ---------- */

.opl-main {
  display: flex;
  flex-direction: column;
  min-width: 0;
  padding: 26px 30px 24px;
  overflow: hidden;
}

.opl-kicker {
  margin: 0;
  font-size: 11px;
  letter-spacing: 2.4px;
  text-transform: uppercase;
  color: color-mix(in srgb, var(--muted) 76%, var(--amber));
}

.opl-title {
  margin: 2px 0 18px;
  font-family: var(--font-display);
  font-size: clamp(24px, 2.4vw, 38px);
  font-weight: 400;
  line-height: 1.15;
}

/* The scroll container. The settings card and the shelf are siblings inside it
   so neither can constrain the other's height. */
.opl-board {
  display: flex;
  flex-direction: column;
  gap: 14px;
  min-height: 0;
  overflow-y: auto;
  padding: 2px 4px 8px 0;
  scrollbar-width: thin;
  scrollbar-color: var(--line-strong) transparent;
}

.opl-board::-webkit-scrollbar { width: 8px; }
.opl-board::-webkit-scrollbar-thumb {
  background: var(--line-strong);
  border-radius: 99px;
}

.opl-catalog {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(190px, 1fr));
  gap: 14px;
  align-content: start;
}

/* ---------- game tile ---------- */

.opl-tile {
  padding: 0;
  min-width: 0;
  display: flex;
  flex-direction: column;
  text-align: left;
  overflow: hidden;
  background: var(--surface);
  border: 1px solid var(--line);
  border-radius: 16px;
  box-shadow: var(--shadow-card);
  transition: transform 160ms ease, border-color 160ms ease, box-shadow 160ms ease;
}

.opl-tile:hover:not(.is-open) {
  transform: translateY(-3px);
  border-color: color-mix(in srgb, var(--tile-accent, var(--accent)) 55%, var(--line));
  box-shadow: var(--shadow-panel);
}

.opl-tile-art {
  border-radius: 15px 15px 0 0;
  overflow: hidden;
  width: 100%;
  flex: none;
  display: grid;
  place-items: center;
  height: 92px;
  background: var(--tile-tint, var(--accent-soft));
  color: var(--tile-accent, var(--accent-strong));
  border-bottom: 1px solid color-mix(in srgb, var(--tile-accent, var(--accent)) 20%, transparent);
}

.opl-glyph-img { display: block; }

.opl-tile-body {
  display: block;
  padding: 10px 12px 12px;
}

.opl-tile-eyebrow {
  display: block;
  margin: 0;
  font-size: 10px;
  letter-spacing: 1.6px;
  text-transform: uppercase;
  color: color-mix(in srgb, var(--tile-accent, var(--muted)) 45%, var(--ink));
}

.opl-tile-name {
  display: block;
  margin: 2px 0 0;
  font-size: 15px;
  font-weight: 500;
  line-height: 1.25;
  /* Two lines' worth, so a wrapping title does not make the row ragged. */
  min-height: 2.5em;
}

.opl-tile-meta {
  display: flex;
  align-items: center;
  gap: 5px;
  margin: 3px 0 0;
  font-size: 12px;
  color: var(--muted);
}

.opl-tile-meta svg { flex: none; }


.opl-catalog{grid-template-columns:repeat(2,minmax(0,1fr));gap:18px}
.opl-tile-art{height:clamp(110px,21vh,210px);border:0}
.newyear-cover{display:block;width:100%;height:100%;object-fit:cover}
.opl-tile-body{padding:12px 16px 14px}
.opl-tile-name{font-size:clamp(19px,2.1vw,30px);font-weight:750;line-height:1.04;min-height:0}
.opl-tile-eyebrow{font-size:12px;letter-spacing:.08em}
.opl-tile-meta{font-size:14px}
.opl-shell{background:#e8e4d8}
@media (max-width:760px){.opl-catalog{grid-template-columns:1fr}}

/* Editorial winter show shelf: two rows, artwork remains fully visible. */
.opl-main{padding:24px clamp(20px,3vw,54px) 25px}
.opl-shell:has(.opl-catalog .opl-tile){background:#e8dfcb}
.opl-shell:has(.opl-catalog .opl-tile) .opl-kicker{font-size:clamp(11px,1vw,15px);font-weight:750;color:#6b6d59;letter-spacing:.16em}
.opl-shell:has(.opl-catalog .opl-tile) .opl-title{font:800 clamp(30px,3.8vw,64px)/1.04 Georgia,serif;letter-spacing:-.03em;color:#213d3d;margin:6px 0 16px}
.opl-catalog{gap:clamp(10px,1.4vw,25px)}
.opl-tile{border:0;border-radius:6px;box-shadow:none;background:var(--ny-tile,#173b4c);color:#fff3dd;position:relative;animation:nyAppear .42s cubic-bezier(.15,.82,.22,1) both}
.opl-tile:nth-child(2){animation-delay:.06s}.opl-tile:nth-child(3){animation-delay:.12s}.opl-tile:nth-child(4){animation-delay:.18s}
.opl-tile[data-game-id="tap-race"]{--ny-tile:#173551}
.opl-tile[data-game-id="light-trails"]{--ny-tile:#18395a}
.opl-tile[data-game-id="pantomime"]{--ny-tile:#743d50}
.opl-tile[data-game-id="zeichnen-und-erraten"]{--ny-tile:#205d5f}
.opl-tile-art{height:clamp(110px,min(27vh,22vw),280px);border:0;border-radius:6px 6px 0 0;background:var(--ny-tile)}
.newyear-cover{object-fit:contain;transition:transform .65s cubic-bezier(.16,.84,.21,1)}
.opl-tile:hover .newyear-cover,.opl-tile:focus-visible .newyear-cover{transform:scale(1.045)}
.opl-tile:hover:not(.is-open){transform:translateY(-3px);box-shadow:0 10px 24px #283e3828}
.opl-tile-body{padding:9px 16px 13px;color:#fff4dc;display:grid;grid-template-columns:1fr auto;grid-template-areas:"eyebrow eyebrow" "name players";align-items:end;gap:3px 12px}
.opl-tile-eyebrow{grid-area:eyebrow;color:#dfc7a5}
.opl-tile-name{grid-area:name;font:800 clamp(19px,2.1vw,31px)/1.07 system-ui,sans-serif}
.opl-tile-meta{grid-area:players;color:#f1ddba;margin:0 0 2px;font-weight:650;white-space:nowrap}
.opl-shell:has(.opl-catalog .opl-tile) .opl-dock{background:#1e3437;color:#e0d2b7;border:0}
.opl-shell:has(.opl-catalog .opl-tile) .opl-dock-button{color:#e1d3b6}
.opl-shell:has(.opl-catalog .opl-tile) .opl-dock-button[aria-pressed="true"]{background:#b5c3a2;color:#253f3c}
.opl-shell:has(.opl-catalog .opl-tile) .opl-brand{background:#bc5b4b;color:#fff4da;border-radius:6px;font-weight:800}
@keyframes nyAppear{from{opacity:0;transform:translateY(12px) scale(.985)}to{opacity:1;transform:translateY(0) scale(1)}}
@media (prefers-reduced-motion:reduce){.opl-tile,.newyear-cover{animation:none!important;transition:none!important}}
@media(max-width:900px){.opl-tile-art{height:clamp(106px,21vh,200px)}}
/* ---------- the setup card ---------- */

/*
 * The settings card for the selected game.
 *
 * It borrows the tile's look but not its structure: no art band — a full-width
 * strip of colour above a form is a lot of empty colour — so the glyph shrinks
 * to a badge beside the title and the space goes to the controls.
 */
.opl-open-card {
  flex: none;
  background: var(--surface);
  border: 1px solid var(--tile-accent, var(--accent));
  border-radius: 16px;
  box-shadow: var(--shadow-panel);
}

.opl-setup {
  display: grid;
  gap: 14px;
  padding: 16px;
}

.opl-setup-head {
  display: flex;
  align-items: flex-start;
  gap: 14px;
}

.opl-setup-badge {
  display: grid;
  place-items: center;
  flex: none;
  width: 56px;
  height: 56px;
  border-radius: 15px;
  background: var(--tile-tint, var(--accent-soft));
  color: var(--tile-accent, var(--accent-strong));
}

.opl-setup-title { flex: 1; min-width: 0; }

.opl-setup-desc {
  margin: 6px 0 0;
  max-width: 62ch;
  font-size: 13px;
  line-height: 1.55;
  color: var(--ink-soft);
}

.opl-back {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  flex: none;
  padding: 7px 13px 7px 9px;
  font-size: 13px;
  color: var(--ink-soft);
  background: var(--surface-muted);
  border: 1px solid var(--line);
  border-radius: 99px;
  transition: background 140ms ease, color 140ms ease;
}

.opl-back:hover {
  background: var(--paper-deep);
  color: var(--ink);
}

/* justify-items keeps the stepper at its natural width instead of letting the
   grid stretch it across the whole card. */
.opl-field {
  display: grid;
  gap: 7px;
  justify-items: start;
}

.opl-field-label {
  margin: 0;
  font-size: 11px;
  letter-spacing: 1.4px;
  text-transform: uppercase;
  color: var(--muted);
}

.opl-field-hint {
  margin: 0;
  font-size: 12px;
  color: var(--muted);
}

.opl-options {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.opl-option {
  padding: 9px 15px;
  font-size: 13px;
  background: var(--surface-muted);
  border: 1px solid var(--line);
  border-radius: 11px;
  transition: background 140ms ease, border-color 140ms ease, color 140ms ease;
}

.opl-option:hover:not(:disabled) {
  border-color: var(--line-strong);
  background: var(--paper-deep);
}

.opl-option[aria-pressed="true"] {
  background: var(--tile-accent, var(--accent));
  border-color: var(--tile-accent, var(--accent));
  color: var(--on-accent);
}

.opl-option:disabled { opacity: 0.45; cursor: default; }

/* Verwandte Schalter stehen zusammen und nebeneinander. Zehn Hausregeln
   untereinander wären eine Wand; in zwei, drei Spalten sind sie eine Liste. */
.opl-group {
  display: grid;
  gap: 8px;
  padding: 11px 13px;
  border: 1px solid var(--line);
  border-radius: 13px;
  background: color-mix(in srgb, var(--surface-muted) 55%, transparent);
}

.opl-group-title {
  margin: 0;
  font-size: 11px;
  letter-spacing: 1.4px;
  text-transform: uppercase;
  color: var(--muted);
}

.opl-group-body {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 6px 12px;
}

.opl-toggle {
  display: flex;
  align-items: center;
  gap: 9px;
  width: 100%;
  padding: 7px 10px;
  font-size: 13px;
  text-align: left;
  background: transparent;
  border: 1px solid transparent;
  border-radius: 10px;
  transition: background 140ms ease, border-color 140ms ease;
}

.opl-toggle:hover:not(:disabled) {
  border-color: var(--line);
  background: var(--paper-deep);
}

.opl-toggle-box {
  flex: 0 0 auto;
  width: 18px;
  height: 18px;
  display: grid;
  place-items: center;
  border: 1px solid var(--line-strong);
  border-radius: 5px;
  background: var(--surface);
  font-size: 12px;
  line-height: 1;
  color: transparent;
}

.opl-toggle[aria-pressed="true"] .opl-toggle-box {
  background: var(--tile-accent, var(--accent));
  border-color: var(--tile-accent, var(--accent));
  color: var(--on-accent);
}

.opl-toggle-text { min-width: 0; }
.opl-toggle-hint {
  display: block;
  font-size: 11px;
  color: var(--muted);
}

.opl-toggle:disabled { opacity: 0.45; cursor: default; }

.opl-stepper {
  display: inline-flex;
  align-items: center;
  gap: 2px;
  padding: 3px;
  background: var(--surface-muted);
  border: 1px solid var(--line);
  border-radius: 11px;
}

.opl-stepper button {
  width: 34px;
  height: 32px;
  font-size: 17px;
  line-height: 1;
  border-radius: 8px;
  color: var(--ink-soft);
  transition: background 140ms ease;
}

.opl-stepper button:hover:not(:disabled) { background: var(--paper-deep); }
.opl-stepper button:disabled { opacity: 0.4; cursor: default; }

.opl-stepper output {
  min-width: 52px;
  text-align: center;
  font-family: var(--font-mono);
  font-size: 15px;
}

/* ---------- right rail ---------- */

.opl-rail {
  display: flex;
  flex-direction: column;
  gap: 14px;
  width: 268px;
  padding: 20px 18px;
  background: var(--surface);
  border-left: 1px solid var(--line);
}

.opl-room-card {
  padding: 14px 14px 16px;
  text-align: center;
  background: var(--surface-raised);
  border: 1px solid var(--line);
  border-radius: 16px;
  box-shadow: var(--shadow-card);
}

.opl-room-label {
  margin: 0 0 6px;
  font-size: 10px;
  letter-spacing: 2.4px;
  text-transform: uppercase;
  color: color-mix(in srgb, var(--muted) 76%, var(--amber));
}

.opl-room-code {
  margin: 0 0 12px;
  font-family: var(--font-mono);
  font-size: 40px;
  line-height: 1;
  letter-spacing: 7px;
  text-indent: 7px;
  color: var(--accent);
}

/* The code keeps its own light plate in both themes so it stays scannable. */
.opl-qr {
  display: block;
  width: 132px;
  height: 132px;
  margin: 0 auto;
  padding: 5px;
  background: #fffdf9;
  border-radius: 10px;
  image-rendering: pixelated;
}

.opl-room-url {
  margin: 10px 0 0;
  font-size: 11px;
  word-break: break-all;
  color: var(--muted);
}

.opl-rail-label {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin: 2px 2px 0;
  font-size: 10px;
  letter-spacing: 2px;
  text-transform: uppercase;
  color: color-mix(in srgb, var(--muted) 76%, var(--amber));
}

.opl-roster {
  display: flex;
  flex-direction: column;
  gap: 3px;
  min-height: 0;
  overflow-y: auto;
  scrollbar-width: thin;
  scrollbar-color: var(--line-strong) transparent;
}

.opl-roster-empty {
  padding: 14px 10px;
  font-size: 12px;
  line-height: 1.5;
  text-align: center;
  color: var(--muted);
  background: var(--surface-muted);
  border: 1px dashed var(--line);
  border-radius: 12px;
}

.opl-player {
  display: flex;
  align-items: center;
  gap: 9px;
  padding: 6px 7px;
  border-radius: 11px;
  transition: background 140ms ease;
}

.opl-player:hover { background: var(--surface-muted); }

.opl-avatar {
  display: grid;
  place-items: center;
  flex: none;
  width: 30px;
  height: 30px;
  border-radius: 50%;
  font-size: 11px;
  font-weight: 500;
  color: var(--on-accent);
  box-shadow: inset 0 0 0 1px color-mix(in srgb, var(--shadow-color) 18%, transparent);
}

.opl-player.is-offline .opl-avatar { opacity: 0.4; }

.opl-player-name {
  flex: 1;
  min-width: 0;
  font-size: 13px;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.opl-player.is-offline .opl-player-name { color: var(--muted); }

.opl-badge {
  display: grid;
  place-items: center;
  flex: none;
  width: 22px;
  height: 22px;
}

.opl-badge-ready { color: var(--sage); }
.opl-badge-crown { color: var(--amber); }
.opl-badge-phone { color: var(--muted); }

.opl-kick {
  display: grid;
  place-items: center;
  flex: none;
  width: 24px;
  height: 24px;
  border-radius: 50%;
  color: var(--danger);
  opacity: 0;
  transition: opacity 140ms ease, background 140ms ease;
}

.opl-player:hover .opl-kick,
.opl-kick:focus-visible { opacity: 1; }

.opl-kick:hover { background: var(--danger-soft); }

/* ---------- primary action ---------- */

.opl-start {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  padding: 13px;
  font-size: 15px;
  font-weight: 500;
  color: var(--on-accent);
  background: var(--accent);
  border-radius: 13px;
  box-shadow: var(--shadow-card);
  transition: background 150ms ease, transform 150ms ease, box-shadow 150ms ease;
}

.opl-start:hover:not(:disabled) {
  background: var(--accent-strong);
  transform: translateY(-2px);
  box-shadow: var(--shadow-panel);
}

.opl-start:active:not(:disabled) { transform: translateY(0); }

.opl-start:disabled {
  color: var(--muted);
  background: var(--surface-muted);
  border: 1px solid var(--line);
  box-shadow: none;
  cursor: default;
}

.opl-note {
  margin: 0;
  font-size: 12px;
  line-height: 1.5;
  text-align: center;
  color: var(--muted);
}

.opl-note.is-error { color: var(--danger); }

/* ---------- narrow screens ---------- */

@media (max-width: 900px) {
  .opl-shell { grid-template-columns: auto minmax(0, 1fr); }
  .opl-rail {
    position: absolute;
    inset: 0 0 auto auto;
    height: 100%;
    box-shadow: var(--shadow-modal);
  }
}

@media (max-width: 640px) {
  .opl-rail { width: 220px; }
  .opl-main { padding: 18px 16px; }
}

@font-face{font-family:WinterPoster;src:url('/newyear/fonts/oswald-bold.woff') format('woff');font-weight:700;font-display:swap}
.opl-shell:has(.opl-catalog .opl-tile){background:#f1dcb3 url('/newyear/paper.svg') 0 0/400px 400px;color:#183848;--ny-paper:#f1dcb3;--ny-ink:#183848;--ny-red:#c13f2e}
.opl-shell:has(.opl-catalog .opl-tile) .opl-main{padding:clamp(14px,2.3vh,28px) clamp(18px,2.7vw,50px) 18px}
.opl-shell:has(.opl-catalog .opl-tile) .opl-kicker{color:#a5352b;letter-spacing:.2em;font:700 clamp(11px,1.3vw,19px)/1.2 WinterPoster,sans-serif}
.opl-shell:has(.opl-catalog .opl-tile) .opl-title{font:700 clamp(30px,min(4.5vw,7.2vh),80px)/1 WinterPoster,'Arial Narrow',sans-serif;color:#183848;text-transform:uppercase;letter-spacing:.015em;transform:rotate(-1.2deg);transform-origin:left;margin:5px 0 clamp(10px,2vh,22px)}
.opl-shell:has(.opl-catalog .opl-tile) .opl-title::after{content:'';height:5px;width:100%;display:block;background:#c13f2e;clip-path:polygon(0 0,90% 0,100% 45%,0 100%);margin-top:5px}
.opl-catalog{gap:clamp(10px,1.4vw,25px)}
.opl-tile{background:var(--ny-tile);border:0;border-radius:0;box-shadow:3px 4px 0 #183848;overflow:hidden;isolation:isolate}
.opl-tile[data-game-id="tap-race"]{--ny-tile:#183848}
.opl-tile[data-game-id="light-trails"]{--ny-tile:#274f60}
.opl-tile[data-game-id="pantomime"]{--ny-tile:#a53a2e}
.opl-tile[data-game-id="zeichnen-und-erraten"]{--ny-tile:#376b66}
.opl-tile-art{height:clamp(100px,min(25vh,20vw),270px);border:0;border-radius:0;position:relative;overflow:hidden}
.newyear-cover{object-fit:cover;filter:none}
.opl-tile-body{background:#183848;background:var(--ny-tile);padding:clamp(7px,1.2vh,14px) 13px;color:#fff1d2;display:grid;grid-template-columns:1fr auto;grid-template-areas:"eyebrow players" "name name";gap:2px 8px}
.opl-tile-name{font:700 clamp(19px,2.3vw,35px)/1.06 WinterPoster,'Arial Narrow',sans-serif;letter-spacing:.01em;text-transform:uppercase}
.opl-tile-eyebrow{font:700 11px/1.1 WinterPoster,sans-serif;letter-spacing:.08em;color:#e8c479;text-transform:uppercase}
.opl-tile-meta{color:#fff1d2;font-size:12px;line-height:1}
.opl-tile:hover:not(.is-open){transform:translateY(-3px) rotate(-.5deg);box-shadow:4px 8px 0 #c13f2e}
.opl-shell:has(.opl-catalog .opl-tile) .opl-dock{background:#183848;color:#f1dcb3}
.opl-shell:has(.opl-catalog .opl-tile) .opl-brand{background:#c13f2e;color:#fff1d2;border-radius:0;font-family:WinterPoster,sans-serif}
.opl-shell:has(.opl-catalog .opl-tile) .opl-rail{background:#ead3a8;border-left:3px solid #183848}
.opl-shell:has(.opl-catalog .opl-tile) .opl-room-code{color:#183848;font-family:WinterPoster,'Arial Narrow',sans-serif;letter-spacing:.09em}
@media(max-width:900px){.opl-tile-art{height:clamp(90px,18vh,170px)}}
`;

/** Injects the stylesheet once per document. */
export function installShellStyles(): void {
  if (document.getElementById(STYLE_ELEMENT_ID)) {
    return;
  }

  const style = document.createElement("style");
  style.id = STYLE_ELEMENT_ID;
  style.textContent = css;
  document.head.appendChild(style);
}
