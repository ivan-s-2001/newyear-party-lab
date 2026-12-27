import Phaser from "phaser";
import { pantomimeManifest } from "../manifest.js";
import type { PantomimeState } from "../protocol.js";
import { bindPlatformTheme, tokens } from "./platformTheme.js";
import type { SupportedLanguage } from "@open-party-lab/game-core";
interface HostState { game?: { phase?: string; state?: unknown } | null; room?: { language?: SupportedLanguage } | null; }
interface HostClient { subscribe(callback: (state: HostState) => void): () => void; getServerTime?(): number; }

export class PantomimeHostScene extends Phaser.Scene {
  private unsubscribe?: () => void;
  private latest: HostState = {};
  private root?: HTMLDivElement;
  private timer?: HTMLElement;
  private client?: HostClient;
  constructor() { super(pantomimeManifest.hostView); }
  create(): void {
    bindPlatformTheme(this.registry);
    const parent = this.game.canvas.parentElement;
    this.root = document.createElement("div");
    this.root.className = "pantomime-host";
    parent?.append(this.root);
    this.client = this.registry.get("hostClient") as HostClient;
    this.unsubscribe = this.client.subscribe((state) => { this.latest = state; this.render(); });
    this.events.once(Phaser.Scenes.Events.SHUTDOWN, () => { this.unsubscribe?.(); this.root?.remove(); this.root = undefined; this.timer = undefined; });
  }
  private render(): void {
    if (!this.root) return;
    const scroll = this.root.querySelector(".pm-words")?.scrollTop ?? 0;
    this.root.replaceChildren(); this.timer = undefined;
    const state = (this.latest.game?.state ?? {}) as Partial<PantomimeState>;
    const language = this.latest.room?.language ?? "de";
    const stageKey = String(state.stage ?? "waiting");
    if (this.root.dataset.stage !== stageKey) {
      this.root.dataset.stage = stageKey;
      if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        this.root.animate([{opacity:.55,transform:"translateY(5px)"},{opacity:1,transform:"translateY(0)"}],{duration:280,easing:"cubic-bezier(.16,.84,.22,1)"});
      }
    }
    const say = (de: string, en: string, es: string, fr: string, ptBR: string) => ({ de, en, es, fr, "pt-BR": ptBR })[language];
    const theme = tokens();
    const style = document.createElement("style");
    style.textContent = `
      .pantomime-host{position:absolute;inset:0;z-index:5;box-sizing:border-box;display:grid;grid-template-rows:auto minmax(0,1fr) auto;gap:22px;padding:clamp(54px,7vw,86px) clamp(24px,4vw,70px) clamp(24px,3vw,44px);background:#f6e8d2 url("/pantomime/stage.svg") center/cover no-repeat;color:#492f42;font-family:system-ui,sans-serif}
      .pm-header{display:flex;align-items:center;justify-content:space-between;gap:24px}.pm-header h1{font:700 clamp(28px,4vw,54px)/1.1 Georgia,serif;margin:8px 0}.pm-kicker{color:#70566a;font-size:14px;text-transform:uppercase;letter-spacing:.12em}.pm-timer{font:700 clamp(38px,6vw,78px)/1 ui-monospace,monospace;font-variant-numeric:tabular-nums;white-space:nowrap}
      .pm-body{display:grid;grid-template-columns:minmax(0,1.6fr) minmax(240px,1fr);gap:40px;min-height:0}.pm-body section{min-width:0;min-height:0;display:flex;flex-direction:column}.pm-stage-art{flex:none;height:clamp(110px,22vh,230px);overflow:hidden;background:#6c3d50;margin-bottom:clamp(12px,2vh,22px);border-radius:8px}.pm-stage-art img{width:100%;height:100%;object-fit:contain;display:block}.pm-body h2{font:800 clamp(20px,2.4vw,34px)/1.1 Georgia,serif;margin:0 0 18px;color:#83474e}.pm-words{overflow:auto;min-height:0;flex:1}.pm-body section:last-child{padding:18px 22px;background:#fff2dc;border-radius:6px;box-shadow:0 5px 0 #d9bda3}.pm-row{display:grid;grid-template-columns:minmax(0,1.2fr) minmax(0,1fr);gap:20px;padding:14px 0;border-bottom:1px solid #c8af9d;font-size:clamp(16px,1.8vw,24px);overflow-wrap:anywhere}.pm-row span:last-child{color:#70566a}.pm-scores{overflow:auto}.pm-scores p{display:flex;justify-content:space-between;gap:16px;font-size:20px;margin:0;padding:10px 0;border-bottom:1px solid #c8af9d}.pm-members{font-size:14px!important;color:#70566a;border:0!important}.pm-footer{font-size:clamp(16px,1.7vw,22px);color:#70566a;line-height:1.4}.pm-empty{font-size:clamp(22px,3vw,38px);line-height:1.3;color:#70566a;padding:30px 0;max-width:30ch}

      @font-face{font-family:WinterPoster;src:url('/newyear/fonts/oswald-bold.woff') format('woff');font-weight:700;font-display:swap}
      .pantomime-host{background:#f1dcb3 url('/pantomime/stage.svg') center/cover no-repeat;color:#183848;padding:clamp(58px,10vh,105px) 5% clamp(40px,7vh,69px);gap:clamp(10px,2.1vh,28px)}
      .pm-header{align-items:flex-end}.pm-header h1{font:700 clamp(38px,min(5.5vw,7.8vh),100px)/1.07 WinterPoster,'Arial Narrow',sans-serif;color:#183848;text-transform:uppercase;letter-spacing:.015em;margin:4px 0 7px;transform:rotate(-1.5deg);transform-origin:left}
      .pm-kicker{font:700 clamp(12px,1.45vw,22px)/1.2 WinterPoster,sans-serif;letter-spacing:.09em;color:#a73529}
      .pm-timer{font:700 clamp(44px,min(7.5vw,11vh),112px)/1 WinterPoster,sans-serif;color:#a73529;transform:rotate(4deg);padding:0 10px 0 18px;border-bottom:5px solid #c13f2e}
      .pm-body{gap:clamp(20px,4vw,70px)}.pm-stage-art{height:clamp(120px,26vh,280px);border-radius:0;background:#a73d2f;box-shadow:4px 5px 0 #183848;transform:rotate(-.8deg);overflow:hidden}
      .pm-stage-art img{object-fit:contain}.pm-body h2{color:#a73529;font:700 clamp(20px,min(2.8vw,4vh),44px)/1 WinterPoster,sans-serif;text-transform:uppercase;letter-spacing:.015em;margin:0 0 12px}.pm-body section:last-child{padding:18px 22px 10px;background:none;border:0;border-left:3px solid #c13f2e;box-shadow:none;border-radius:0}
      .pm-row{border-color:#b09670;color:#183848;padding:11px 0}.pm-row span:last-child{color:#44636b}.pm-scores p{font-size:clamp(17px,2vw,27px);border-color:#b09670;color:#183848}.pm-scores p strong{color:#a73529;font-family:WinterPoster,sans-serif;font-size:1.15em}
      .pm-members,.pm-footer,.pm-empty{color:#31525c}.pm-empty{font-weight:650;font-size:clamp(18px,2.55vw,34px);padding:0;max-width:37ch;margin:5px 0}.pm-footer{font-weight:700;max-width:92%;margin-bottom:3px}
      @media(max-width:700px){.pm-body{grid-template-columns:1fr;overflow:auto;gap:24px}.pm-body section{min-height:180px}.pm-header{gap:12px}.pm-row{font-size:16px}.pantomime-host{gap:16px}}
    `;
    this.root.append(style);
    const add = (parent: HTMLElement, tag: string, text: string, cls?: string) => {
      const element = document.createElement(tag); element.textContent = text; if (cls) element.className = cls; parent.append(element); return element;
    };
    const header = add(this.root, "header", "", "pm-header");
    const title = add(header, "div", "");
    add(title, "div", `${say("Pantomime", "Новогодний крокодил", "Mímica", "Mimes", "Mímica")} · ${state.mode==="team"?say("Teams","Команды","Equipos","Équipes","Equipes"):say("Solo","Каждый за себя","Individual","Solo","Individual")} · ${say("Zug", "Ход", "Turno", "Tour", "Turno")} ${state.turnNumber ?? 1}`, "pm-kicker");
    add(title, "h1", !state.actorPlayerId ? say("Pantomime startet gleich", "Сейчас начнём", "La mímica empieza pronto", "Les mimes commencent bientôt", "A mímica começa em breve") : state.stage === "review" ? say(`${state.actorName ?? "…"} prüft die Treffer`, `${state.actorName ?? "…"} проверяет ответы`, `${state.actorName ?? "…"} revisa los aciertos`, `${state.actorName ?? "…"} vérifie les réponses`, `${state.actorName ?? "…"} confere os acertos`)
      : state.stage === "acting" ? say(`${state.actorName ?? "…"} stellt dar`, `${state.actorName ?? "…"} показывает`, `${state.actorName ?? "…"} está actuando`, `${state.actorName ?? "…"} mime`, `${state.actorName ?? "…"} está encenando`)
      : say(`${state.actorName ?? "…"} ist dran`, `Следующий — ${state.actorName ?? "…"}`, `Sigue ${state.actorName ?? "…"}`, `À ${state.actorName ?? "…"}`, `É a vez de ${state.actorName ?? "…"}`));
    this.timer = add(header, "div", "", "pm-timer");
    const body = add(this.root, "div", "", "pm-body");
    const words = add(body, "section", "");
    if(state.stage!=="review"){
      const stage=add(words,"div","","pm-stage-art");
      stage.setAttribute("aria-hidden","true");const actor=document.createElement("img");actor.src="/pantomime/stage-actor.svg";actor.alt="";stage.append(actor);
    }
    add(words, "h2", say("Begriffe & Ratende", "Угаданные задания", "Palabras y adivinadores", "Mots et personnes qui devinent", "Palavras e quem adivinha"));
    const list = add(words, "div", "", "pm-words");
    if (!state.entries?.length) add(list, "p", state.stage === "ready"
      ? say("Der Darsteller deckt auf dem Handy den ersten Begriff auf. Erst dann läuft die Zeit.", "Открой первое задание на телефоне. Только после этого пойдёт время.", "Quien actúa revela la primera palabra en su celular para iniciar el reloj.", "La personne qui mime révèle le premier mot sur son téléphone pour lancer le chrono.", "Quem atua revela a primeira palavra no celular para iniciar o cronômetro.")
      : say("Ratet laut. Wer richtig liegt, drückt Erraten auf dem Handy.", "Угадывайте вслух. Нажмите «Угадал!» на телефоне после верного ответа.", "Adivinen en voz alta. Pulsen ¡Adivinada! en el celular al acertar.", "Devinez à voix haute. Appuyez sur Trouvé sur votre téléphone si vous avez bon.", "Adivinhem em voz alta. Toquem em Acertei! no celular quando acertarem."), "pm-empty");
    for (const entry of state.entries ?? []) {
      const row = add(list, "div", "", "pm-row");
      add(row, "strong", entry.term);
      const guesser = state.players?.find((p) => p.id === entry.guesserPlayerId);
      add(row, "span", guesser ? `${guesser.name}${state.mode === "team" ? ` · ${guesser.teamId === "team1" ? "Первая команда" : "Вторая команда"}` : ""}`
        : entry.status === "timeout" ? say("Offen bei Zeitablauf", "Не угадано", "Pendiente al acabarse el tiempo", "Non résolu à la fin du chrono", "Não resolvida quando o tempo acabou") : say("Kein Punkt / übersprungen", "Пропуск, без очков", "Sin punto / saltada", "Aucun point / passé", "Sem ponto / pulada"));
    }
    list.scrollTop = state.stage === "review" ? scroll : list.scrollHeight;
    const scores = add(body, "section", "");
    add(scores, "h2", say("Punktestand", "Очки", "Marcador", "Scores", "Placar"));
    const standings = add(scores, "div", "", "pm-scores");
    if (state.mode === "team") {
      for (const team of ["team1", "team2"] as const) {
        const line = add(standings, "p", ""); add(line, "strong", team === "team1" ? "Первая команда" : "Вторая команда"); add(line, "span", String(state.teamScores?.[team] ?? 0));
        add(standings, "p", (state.players ?? []).filter((p) => p.teamId === team).map((p) => p.name).join(" · "), "pm-members");
      }
    } else for (const player of [...(state.players ?? [])].sort((a,b) => (state.gameScores?.[b.id] ?? 0) - (state.gameScores?.[a.id] ?? 0))) {
      const line = add(standings, "p", ""); add(line, "span", player.name); add(line, "strong", String(state.gameScores?.[player.id] ?? 0));
    }
    add(this.root, "footer", state.stage === "review"
      ? say("Treffer können korrigiert werden. Erst nach Bestätigung des Darstellers ist die nächste Person dran.", "Проверяем очки. Следующий игрок начнёт после подтверждения.", "Se pueden corregir los aciertos. La siguiente persona empieza cuando quien actúa confirma.", "Les réponses peuvent être corrigées. Le prochain tour commence après confirmation.", "Os acertos podem ser corrigidos. A próxima pessoa começa após a confirmação de quem atua.")
      : state.stage === "ready" ? say("Warten auf das erste Aufdecken · die Zeit läuft noch nicht.", "Ждём первое задание, время ещё не идёт.", "Esperando la primera revelación · el reloj aún no corre.", "En attente de la première révélation · le chrono est arrêté.", "Aguardando a primeira revelação · o cronômetro ainda não está rodando.")
      : `${say("Nur Gesten · Weiter übrig", "Только жесты · пропусков осталось", "Solo gestos · saltos restantes", "Gestes uniquement · passes restantes", "Só gestos · pulos restantes")}: ${(state.skipLimit ?? 3) - (state.skipsUsed ?? 0)}${state.mode === "team" ? ` · ${state.actorTeamId === "team1" ? "Первая команда" : "Вторая команда"} ${say("rät", "угадывает", "está adivinando", "devine", "está adivinhando")}` : ""}`, "pm-footer");
    this.update();
  }
  update(): void {
    if (!this.timer) return;
    const state = (this.latest.game?.state ?? {}) as Partial<PantomimeState>;
    const now = this.client?.getServerTime?.() ?? Date.now();
    const seconds = state.stage === "acting" ? Math.max(0, Math.ceil(((state.finishAt ?? now) - now) / 1000)) : 0;
    const label = state.stage === "ready" ? "—" : state.stage === "review" ? "✓" : `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2,"0")}`;
    if (this.timer.textContent !== label) this.timer.textContent = label;
  }
}
export const hostGame = { id: pantomimeManifest.id, displayName: pantomimeManifest.displayName, sceneKey: pantomimeManifest.hostView, scene: PantomimeHostScene } as const;
