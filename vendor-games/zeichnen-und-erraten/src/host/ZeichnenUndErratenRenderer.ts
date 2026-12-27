import Phaser from "phaser";
import { tokens, tokenColor } from "./platformTheme.js";

type SupportedLanguage = "de" | "en" | "es" | "fr" | "pt-BR";

/**
 * This screen is chrome, not artwork.
 *
 * There is no painted background here — a drawing board and a guess
 * list, all of them surfaces. They used to be fixed dark slate while the text
 * on top already read the room's tokens, which in the light theme produced dark
 * ink on a dark panel. Surfaces and ink now come from the same place, so the
 * whole screen follows the room.
 */
const hostTheme = {
  titleFont: "WinterPoster, Arial Narrow, Arial, sans-serif",
  bodyFont: "Arial, Helvetica, sans-serif"
} as const;

interface DrawingPoint {
  x: number;
  y: number;
}

interface DrawingStroke {
  id: string;
  color: string;
  points: DrawingPoint[];
}

interface GuessEntry {
  playerName: string;
  guess: string;
  correct: boolean;
}

export interface ZeichnenUndErratenRenderState {
  gameScores?: Array<{ playerId: string; playerName: string; total: number; delta: number }>;
  drawerName?: string;
  maskedWord?: string;
  finishAt?: number | null;
  canvasAspectRatio?: number;
  revealedWord?: string;
  strokes?: DrawingStroke[];
  guesses?: GuessEntry[];
  winnerName?: string;
}

/**
 * A stroke without a colour falls back to the board's own ink, so an older
 * stroke recorded before a theme switch still contrasts with the board.
 */
function parseStrokeColor(color: string | undefined): number {
  if (!color) {
    return 0x183848;
  }

  return Phaser.Display.Color.HexStringToColor(color).color;
}

export function renderZeichnenUndErratenState(
  scene: Phaser.Scene,
  state: ZeichnenUndErratenRenderState,
  _message: string,
  language?: SupportedLanguage
): void {
  const words = {
    de: { drawing: "Zeichnet", over: "Runde vorbei", word: "Wort", reveal: "DAS WORT WAR", points: "Zeichnen & Erraten · Punkte", guesses: "Tipps" },
    en: { drawing: "Рисует", over: "Раунд окончен", word: "Слово", reveal: "ВОТ ЧТО РИСОВАЛИ", points: "Снежный рисунок · очки", guesses: "Ответы" },
    es: { drawing: "Dibuja", over: "Fin de la ronda", word: "Palabra", reveal: "LA PALABRA ERA", points: "Dibuja y adivina · Puntos", guesses: "Respuestas" },
    fr: { drawing: "Dessine", over: "Fin de la manche", word: "Mot", reveal: "LE MOT ÉTAIT", points: "Dessine et devine · Points", guesses: "Propositions" },
    "pt-BR": { drawing: "Desenho", over: "Fim da rodada", word: "Palavra", reveal: "A PALAVRA ERA", points: "Desenhe e adivinhe · Pontos", guesses: "Palpites" }
  }[language ?? "de"];
  const width = scene.scale.width;
  const height = scene.scale.height;
  const pad = Math.max(16, Math.min(24, width * .02));
  const gap = 16;
  const headerHeight = 62;
  const reveal = state.revealedWord !== undefined;
  const panelWidth = reveal ? Math.min(520, width * 0.4) : Math.min(324, width * 0.25);
  const availableWidth = Math.max(1, width - pad * 2 - gap - panelWidth);
  const boardAspect = Math.max(0.4, Math.min(2.5, state.canvasAspectRatio ?? 4 / 3));
  const availableHeight = Math.max(1, height - pad * 2 - headerHeight - gap);
  const boardWidth = Math.min(availableWidth, availableHeight * boardAspect);
  const boardHeight = boardWidth / boardAspect;
  const boardX = pad + (availableWidth - boardWidth) / 2;
  const boardY = pad + headerHeight + gap;
  const surface = 0xf1dcb3;
  const line = 0x183848;
  const trim = scene.add.graphics();
  trim.fillStyle(0xc13f2e,1).fillPoints([{x:0,y:headerHeight+pad+2},{x:width*.76,y:headerHeight+pad-2},{x:width*.73,y:headerHeight+pad+8},{x:0,y:headerHeight+pad+10}],true);
  trim.fillStyle(0x456f75,.9).fillPoints([{x:0,y:height},{x:width*.39,y:height-66},{x:width*.61,y:height},{x:0,y:height}],true);
  trim.fillStyle(0xc13f2e,1).fillRect(boardX+7,boardY+8,boardWidth,boardHeight);
  trim.fillStyle(0x0e2833,.7).fillRect(boardX-7,boardY-4,boardWidth+7,boardHeight+6);

  // The board is the canvas people draw on, so it takes the room's brightest
  // surface: paper in the light theme, the raised slate in the dark one.
  scene.add
    .rectangle(
      boardX + boardWidth / 2,
      boardY + boardHeight / 2,
      boardWidth,
      boardHeight,
      0xfff1d2,
      1
    )
    .setStrokeStyle(2, line, 0.9);

  const graphics = scene.add.graphics();

  for (const stroke of state.strokes ?? []) {
    const color = parseStrokeColor(stroke.color);

    if (stroke.points.length < 2) {
      const p = stroke.points[0];
      if (p) {
        graphics.fillStyle(color, 1);
        graphics.fillCircle(boardX + p.x * boardWidth, boardY + p.y * boardHeight, boardWidth * 0.004);
      }
      continue;
    }

    graphics.lineStyle(boardWidth * 0.008, color, 1);
    graphics.beginPath();
    stroke.points.forEach((point, index) => {
      const x = boardX + point.x * boardWidth;
      const y = boardY + point.y * boardHeight;
      if (index === 0) {
        graphics.moveTo(x, y);
      } else {
        graphics.lineTo(x, y);
      }
    });
    graphics.strokePath();
  }

  const panelX = width - pad - panelWidth;
  const panelHeight = reveal ? availableHeight : boardHeight;
  const guessCount = Math.max(1, Math.min(9, Math.floor((boardHeight - 125) / 58)));
  const guesses = (state.guesses ?? []).slice(-guessCount).reverse();

  const remainingSeconds = state.finishAt === null || state.finishAt === undefined
    ? null
    : Math.max(0, Math.ceil((state.finishAt - Date.now()) / 1_000));
  const timerText = remainingSeconds === null
    ? null
    : `${Math.floor(remainingSeconds / 60)}:${String(remainingSeconds % 60).padStart(2, "0")}`;
  scene.add.text(pad, pad + 6, `${words.drawing}: ${state.drawerName ?? "-"}`, {
    fontFamily: hostTheme.titleFont,
    fontSize: `${Math.min(42,Math.round(width*.037))}px`,fontStyle:"bold",
    color: "#fff1d2"
  });
  scene.add.text(width * 0.53, pad + 8, reveal ? words.over : `${words.word}: ${state.maskedWord ?? ""}`, {
    fontFamily: hostTheme.bodyFont,
    fontSize: "26px",fontStyle:"bold",
    color: "#f1dcb3"
  });
  if (!reveal && timerText !== null) {
    scene.add.text(width - pad - 150, pad + 2, timerText, {
      fontFamily: hostTheme.titleFont,
      fontSize: "42px",
      color: remainingSeconds !== null && remainingSeconds <= 10 ? "#e5b54d" : "#fff1d2",
      align: "right",
      fixedWidth: 150
    });
  }

  scene.add
    .rectangle(panelX + panelWidth / 2, boardY + panelHeight / 2, panelWidth, panelHeight, surface, 1);
  trim.fillStyle(0xc13f2e,1).fillRect(panelX,boardY,8,panelHeight);

  if (reveal) {
    scene.add.text(panelX + 16, boardY + 12, words.reveal, {
      fontFamily: hostTheme.bodyFont, fontSize: "14px", color: "#38545c"
    });
    const word = scene.add.text(panelX + 16, boardY + 36, state.revealedWord ?? "", {
      fontFamily: hostTheme.titleFont, fontSize: "36px", fontStyle: "bold", color: "#27634f",
      wordWrap: { width: panelWidth - 32 }
    });
    let wordFontSize = 36;
    while ((word.height > 84 || word.width > panelWidth - 32) && wordFontSize > 20) {
      wordFontSize -= 2;
      word.setFontSize(wordFontSize);
    }
    scene.add.text(panelX + 16, boardY + 132, words.points, {
      fontFamily: hostTheme.bodyFont, fontSize: "18px", color: "#183848"
    });
    const scores = [...(state.gameScores ?? [])].sort((a, b) => b.total - a.total);
    const columns = scores.length > 10 ? 2 : 1;
    const rows = Math.max(1, Math.ceil(scores.length / columns));
    const columnGap = columns === 2 ? 18 : 0;
    const columnWidth = (panelWidth - 32 - columnGap) / columns;
    // Leave the lower corner clear for the platform's fullscreen/host controls.
    const rowHeight = Math.min(44, (panelHeight - 286) / rows);
    const fontSize = Math.max(12, Math.min(21, rowHeight - 10));
    scores.forEach((entry, index) => {
      const x = panelX + 16 + Math.floor(index / rows) * (columnWidth + columnGap);
      const y = boardY + 166 + (index % rows) * rowHeight;
      scene.add.text(x, y, entry.playerName, {
        fontFamily: hostTheme.bodyFont, fontSize: `${fontSize}px`,
        color: entry.delta > 0 ? "#27634f" : "#183848",
        wordWrap: { width: columnWidth - 88 }, maxLines: 1
      });
      scene.add.text(x + columnWidth - 80, y, `${entry.total}${entry.delta > 0 ? ` (+${entry.delta})` : ""}`, {
        fontFamily: hostTheme.titleFont, fontSize: `${Math.max(12, fontSize - 2)}px`, color: "#183848",
        fixedWidth: 76, align: "right"
      });
    });
    return;
  }

  scene.add.text(panelX + 14, boardY + 12, words.guesses, {
    fontFamily: hostTheme.titleFont,
    fontSize: "26px",
    color: "#183848"
  });

  if(!guesses.length) scene.add.text(panelX+14,boardY+60,language==="en"?"Первые ответы появятся здесь.":"…",{fontFamily:hostTheme.bodyFont,fontSize:"20px",color:"#38545c",wordWrap:{width:panelWidth-28}});
  guesses.forEach((entry, index) => {
    scene.add.text(panelX + 14, boardY + 50 + index * 58, `${entry.playerName}: ${entry.guess}`, {
      fontFamily: hostTheme.bodyFont,
      fontSize: "21px",
      wordWrap: { width: panelWidth - 28 },
      maxLines: 2,
      color: entry.correct ? "#27634f" : "#38545c"
    });
  });

}
