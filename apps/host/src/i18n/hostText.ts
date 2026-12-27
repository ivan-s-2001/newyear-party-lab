import {
  defaultLanguage,
  normalizeLanguage,
  type RoomLifecycle,
  type SupportedLanguage
} from "@open-party-lab/protocol";
import { additionalHostText } from "./hostAdditionalText.js";

const languagePreferenceKey = "open-party-lab.host-language";

export function readStoredHostLanguage(): SupportedLanguage {
  if (typeof window === "undefined" || typeof window.localStorage === "undefined") {
    return defaultLanguage;
  }

  return normalizeLanguage(window.localStorage.getItem(languagePreferenceKey));
}

export function writeStoredHostLanguage(language: SupportedLanguage): void {
  if (typeof window === "undefined" || typeof window.localStorage === "undefined") {
    return;
  }

  window.localStorage.setItem(languagePreferenceKey, language);
}

export interface HostText {
  showRules: string;
  shuffleTeams: string;
  reconnectingToRoom: string;
  connectionFailed: string;
  tryAgainOffline: string;
  tryAgainTimeout: string;
  languageLabel: string;
  themeLabel: string;
  themeLight: string;
  themeDark: string;
  phoneController: string;
  showPhoneController: string;
  hide: string;
  fullscreen: string;
  exitFullscreen: string;
  fpsLabel: string;
  musicVolumeLabel: string;
  soundEffectsVolumeLabel: string;
  hostControlsTitle: string;
  hostControlsSubtitle: string;
  close: string;
  noGame: string;
  connected: string;
  waitingForRoom: string;
  offline: string;
  connectionMissing: string;
  players: string;
  playerRange: (min: number, max: number) => string;
  selected: string;
  lobby: string;
  connectedShort: string;
  noPlayersJoined: string;
  noPlayersConnected: string;
  roomListPending: string;
  moderationAllowed: string;
  moderationLocked: string;
  ready: string;
  waiting: string;
  reconnecting: string;
  notReady: string;
  kick: string;
  kickPlayer: (name: string) => string;
  roomCode: string;
  join: string;
  lobbyTitle: string;
  lobbyPlayersTitle: string;
  quickStartTitle: string;
  quickStartLines: string[];
  gameSelectionFallback: string;
  gameSelectRoundActiveSubtitle: string;
  gameSelectAutoReadySubtitle: string;
  gameSelectClassicSubtitle: string;
  playerStatusTitle: string;
  noActiveGameTitle: string;
  noActiveGameSelectLine: string;
  noActiveGameRoundActiveLine: string;
  noActiveGameStartLine: string;
  playersConnected: (count: number, max: number) => string;
  activeRoundLockedLine: string;
  setupChoicePendingLine: string;
  autoReadyLine: string;
  spaceStartLine: string;
  setupControlsLine: string;
  afterRoundSwitchLine: string;
  autoStartsWhenReadyLine: string;
  readyVisibleLine: string;
  setupFollowsTitle: string;
  readyToStartTitle: string;
  backToMenu: string;
  backToMenuShort: string;
  gameLobbySubtitle: string;
  gameLobbySetupTitle: string;
  characterSelecting: string;
  morePlayers: (count: number) => string;
  errorLabel: string;
  roomPrefix: string;
  hostCreatingRoom: string;
  hostConnecting: string;
  scanQr: string;
  hostPageHint: string;
  serverOnline: string;
  serverOffline: string;
  readyNextTitle: string;
  lifecycle: (phase: RoomLifecycle | string) => string;
  hostControlRequestTitle: string;
  hostControlRequestBody: (name: string) => string;
  hostControlRequestHint: string;
  hostControlAllow: string;
  hostControlDeny: string;
  hostControlDelegatedTitle: string;
  hostControlDelegatedBody: (name: string) => string;
  hostControlReclaim: string;
  roundPausedTitle: string;
  roundPausedByPlayer: (name: string) => string;
  roundPausedByScreen: string;
  roundPausedHint: string;
  shellKicker: string;
  shellTitle: string;
  shellSetupKicker: string;
  shellStartRound: string;
  shellRoundRunning: string;
  shellBackToCatalog: string;
  shellRosterEmpty: string;
  shellNeedsPlayers: (missing: number) => string;
  shellReadyCount: (ready: number, total: number) => string;
  roomExpiryTitle: string;
  roomExpiryBody: (minutes: number) => string;
  roomExpiryExtend: string;
  roomExpiryExtending: string;
  roomExpiryExtended: string;
  roomExpiryCountdown: (time: string) => string;
}

const hostText = {
  de: {
    showRules: "Regeln anzeigen",
    shuffleTeams: "Teams neu mischen",
    reconnectingToRoom: "Verbindung unterbrochen. Dein Raum wird automatisch wieder verbunden…",
    connectionFailed: "Verbindung zum Server fehlgeschlagen",
    tryAgainOffline: "Keine Verbindung. Bitte erneut versuchen.",
    tryAgainTimeout: "Keine Antwort. Bitte erneut versuchen.",
    shellKicker: "Spiel waehlen",
    shellTitle: "Was spielen wir?",
    shellSetupKicker: "Einstellungen",
    shellStartRound: "Runde starten",
    shellRoundRunning: "Runde laeuft",
    shellBackToCatalog: "Zur Auswahl",
    shellRosterEmpty: "Noch niemand da. Code scannen zum Beitreten.",
    shellNeedsPlayers: (missing: number) =>
      missing === 1 ? "Es fehlt noch 1 Spieler." : `Es fehlen noch ${missing} Spieler.`,
    shellReadyCount: (ready: number, total: number) => `${ready} von ${total} bereit`,
    roomExpiryTitle: "Raum laeuft bald ab",
    roomExpiryBody: (minutes: number) => `Dieser Raum wird in etwa ${minutes} Minuten geschlossen.`,
    roomExpiryExtend: "Um 1 Stunde verlaengern",
    roomExpiryExtending: "Verlaengere...",
    roomExpiryExtended: "Raum um eine Stunde verlängert.",
    roomExpiryCountdown: (time: string) => `Dieser Raum wird in ${time} geschlossen.`,
    roundPausedTitle: "Runde angehalten",
    roundPausedByPlayer: (name: string) => `${name} hat das Host-Menue geoeffnet.`,
    roundPausedByScreen: "Das Host-Menue ist geoeffnet.",
    roundPausedHint: "Es geht weiter, sobald das Menue geschlossen wird.",
    hostControlRequestTitle: "Steuerung uebernehmen?",
    hostControlRequestBody: (name: string) => `${name} moechte den Host steuern.`,
    hostControlRequestHint: "Spielauswahl, Rundenstart und Spielerverwaltung wandern aufs Handy.",
    hostControlAllow: "Erlauben",
    hostControlDeny: "Ablehnen",
    hostControlDelegatedTitle: "Handy steuert",
    hostControlDelegatedBody: (name: string) => `${name} steuert den Host.`,
    hostControlReclaim: "Zurueckholen",
    languageLabel: "Sprache",
    themeLabel: "Design",
    themeLight: "Hell",
    themeDark: "Dunkel",
    phoneController: "Handy-Controller",
    showPhoneController: "Handy-Controller anzeigen",
    hide: "Verstecken",
    fullscreen: "Vollbild",
    exitFullscreen: "Vollbild beenden",
    fpsLabel: "FPS",
    musicVolumeLabel: "Musik",
    soundEffectsVolumeLabel: "Soundeffekte",
    hostControlsTitle: "Host-Steuerung",
    hostControlsSubtitle: "Audio, Bild, Sprache, Spieler",
    close: "Schliessen",
    noGame: "Kein Spiel",
    connected: "Verbunden",
    waitingForRoom: "Warte auf Raum",
    offline: "Offline",
    connectionMissing: "Verbindung fehlt",
    players: "Spieler",
    playerRange: (min: number, max: number) => `${min}-${max} Spieler`,
    selected: "Ausgewaehlt",
    lobby: "Lobby",
    connectedShort: "verbunden",
    noPlayersJoined: "Noch keine Spieler beigetreten.",
    noPlayersConnected: "Noch keine Spieler verbunden.",
    roomListPending: "Sobald ein Raum da ist, erscheint die Liste hier.",
    moderationAllowed: "Spieler koennen im Lobby- oder Zwischenrunden-Zustand entfernt werden.",
    moderationLocked: "Waehrend einer aktiven Runde ist Kicken gesperrt.",
    ready: "bereit",
    waiting: "wartet",
    reconnecting: "verbindet neu",
    notReady: "nicht bereit",
    kick: "Kicken",
    kickPlayer: (name: string) => `Spieler ${name} kicken`,
    roomCode: "RAUMCODE",
    join: "Join",
    lobbyTitle: "Party Lobby",
    lobbyPlayersTitle: "Spieler in der Lobby",
    quickStartTitle: "Schnellstart",
    quickStartLines: [
      "Klick oder Zahlentaste waehlt ein Spiel.",
      "Start danach automatisch oder mit SPACE."
    ],
    gameSelectionFallback: "Spielauswahl",
    gameSelectRoundActiveSubtitle:
      "Die Spieluebersicht ist offen. Solange eine Runde laeuft, bleiben Auswahl und Start gesperrt.",
    gameSelectAutoReadySubtitle:
      "Spiel per Maus oder Zahlentaste wechseln. Ready-basierte Runden starten automatisch.",
    gameSelectClassicSubtitle:
      "Spiel per Maus oder Zahlentaste wechseln. Standard-Runden starten mit SPACE.",
    playerStatusTitle: "Spielerstatus",
    noActiveGameTitle: "Noch kein Spiel aktiv",
    noActiveGameSelectLine: "Waehle oben eine Spielkarte aus.",
    noActiveGameRoundActiveLine:
      "Die aktuelle Runde laeuft noch. Nach dem Ende kannst du hier wieder ein neues Spiel waehlen.",
    noActiveGameStartLine:
      "Danach startet die Runde je nach Spiel automatisch ueber Bereitschaft oder klassisch mit SPACE.",
    playersConnected: (count: number, max: number) => `Spieler verbunden: ${count}/${max}`,
    activeRoundLockedLine:
      "Aktive Runde laeuft gerade. Die Auswahl bleibt sichtbar, ist aber bis zum Rundenende gesperrt.",
    setupChoicePendingLine: "Alle Spieler muessen zuerst ihre Auswahl treffen.",
    autoReadyLine: "Alle Spieler muessen am Handy bereit sein.",
    spaceStartLine: "SPACE startet die Runde, sobald genug Spieler verbunden sind.",
    setupControlsLine: "Dieses Spiel hat Setup-Optionen, die direkt hier gesetzt werden.",
    afterRoundSwitchLine: "Nach dem Rundenende kannst du hier wieder frei umschalten.",
    autoStartsWhenReadyLine: "Sobald alle wieder bereit sind, startet die Runde automatisch.",
    readyVisibleLine: "Bereitschaft und Startstatus bleiben hier sichtbar.",
    setupFollowsTitle: "Setup folgt",
    readyToStartTitle: "Startbereit",
    backToMenu: "Zum Hauptmenue",
    backToMenuShort: "Menue",
    gameLobbySubtitle: "Stellt die Runde ein und startet gemeinsam.",
    gameLobbySetupTitle: "Rundeneinstellungen",
    characterSelecting: "Charakter waehlt noch",
    morePlayers: (count: number) => `+${count} weitere Spieler`,
    errorLabel: "Fehler",
    roomPrefix: "Raum",
    hostCreatingRoom: "Raum wird erstellt ...",
    hostConnecting: "Verbinde Host mit Server ...",
    scanQr: "QR scannen oder Link am Handy oeffnen",
    hostPageHint: "Am Handy immer den angezeigten Controller-Link oder QR-Code verwenden.",
    serverOnline: "Server online",
    serverOffline: "Server offline",
    readyNextTitle: "Bereit fuer die naechste Runde",
    lifecycle: (phase: RoomLifecycle | string) => phase
  },
  en: {
    showRules: "Правила",
    shuffleTeams: "Перемешать команды",
    reconnectingToRoom: "Связь прервалась. Восстанавливаем подключение…",
    connectionFailed: "Не удалось подключиться",
    tryAgainOffline: "Нет соединения. Повторите попытку.",
    tryAgainTimeout: "Нет ответа. Повторите попытку.",
    shellKicker: "Выберите игру",
    shellTitle: "Во что играем?",
    shellSetupKicker: "Настройки",
    shellStartRound: "Начать раунд",
    shellRoundRunning: "Раунд идёт",
    shellBackToCatalog: "К играм",
    shellRosterEmpty: "Пока никого. Отсканируйте QR-код.",
    shellNeedsPlayers: (missing: number) =>
      missing === 1 ? "Нужен ещё один игрок." : `${missing} игроков ещё не хватает.`,
    shellReadyCount: (ready: number, total: number) => `${ready} of ${total} готов`,
    roomExpiryTitle: "Комната скоро закроется",
    roomExpiryBody: (minutes: number) => `This room will close in about ${minutes} minutes.`,
    roomExpiryExtend: "Extend by 1 hour",
    roomExpiryExtending: "Extending...",
    roomExpiryExtended: "Room extended by one hour.",
    roomExpiryCountdown: (time: string) => `This room will close in ${time}.`,
    roundPausedTitle: "Пауза",
    roundPausedByPlayer: (name: string) => `${name} opened the host menu.`,
    roundPausedByScreen: "Открыто меню ведущего.",
    roundPausedHint: "Закройте меню, чтобы продолжить.",
    hostControlRequestTitle: "Передать управление?",
    hostControlRequestBody: (name: string) => `${name} просит управление.`,
    hostControlRequestHint: "Выбор игры и управление перейдут на телефон.",
    hostControlAllow: "Разрешить",
    hostControlDeny: "Отклонить",
    hostControlDelegatedTitle: "Управление с телефона",
    hostControlDelegatedBody: (name: string) => `${name} ведёт игру.`,
    hostControlReclaim: "Вернуть управление",
    languageLabel: "Язык",
    themeLabel: "Оформление",
    themeLight: "Светлое",
    themeDark: "Тёмное",
    phoneController: "Телефон",
    showPhoneController: "Показать подключение",
    hide: "Скрыть",
    fullscreen: "На весь экран",
    exitFullscreen: "Выйти из полноэкранного режима",
    fpsLabel: "FPS",
    musicVolumeLabel: "Музыка",
    soundEffectsVolumeLabel: "Звуки",
    hostControlsTitle: "Управление",
    hostControlsSubtitle: "Звук, экран, язык и игроки",
    close: "Закрыть",
    noGame: "Нет игры",
    connected: "Подключено",
    waitingForRoom: "Ожидаем комнату",
    offline: "Нет сети",
    connectionMissing: "Нет подключения",
    players: "Игроки",
    playerRange: (min: number, max: number) => `${min}-${max} players`,
    selected: "Выбрано",
    lobby: "Лобби",
    connectedShort: "подключено",
    noPlayersJoined: "Никто ещё не подключился.",
    noPlayersConnected: "Нет подключённых игроков.",
    roomListPending: "The player list appears here once a room exists.",
    moderationAllowed: "Players can be removed in the lobby or between rounds.",
    moderationLocked: "Kicking is locked during an active round.",
    ready: "готов",
    waiting: "ожидает",
    reconnecting: "переподключение",
    notReady: "не готов",
    kick: "Удалить",
    kickPlayer: (name: string) => `Удалить игрока ${name}`,
    roomCode: "КОД КОМНАТЫ",
    join: "Подключиться",
    lobbyTitle: "Party Lobby",
    lobbyPlayersTitle: "Players in Lobby",
    quickStartTitle: "Начало",
    quickStartLines: [
      "Click or press a number key to pick a game.",
      "Then start automatically or with SPACE."
    ],
    gameSelectionFallback: "Выбор игры",
    gameSelectRoundActiveSubtitle:
      "The game overview is open. While a round is running, selection and start stay locked.",
    gameSelectAutoReadySubtitle:
      "Switch games with the mouse or number keys. Ready-based rounds start automatically.",
    gameSelectClassicSubtitle:
      "Switch games with the mouse or number keys. Standard rounds start with SPACE.",
    playerStatusTitle: "Состояние игроков",
    noActiveGameTitle: "Нет активной игры",
    noActiveGameSelectLine: "Выберите игру.",
    noActiveGameRoundActiveLine:
      "The current round is still running. Once it ends, you can choose a new game here.",
    noActiveGameStartLine:
      "After that, the round starts either through readiness or classically with SPACE.",
    playersConnected: (count: number, max: number) => `Players connected: ${count}/${max}`,
    activeRoundLockedLine:
      "An active round is running. The selection stays visible, but it is locked until the round ends.",
    setupChoicePendingLine: "All players need to make their selection first.",
    autoReadyLine: "All players need to be ready on their phones.",
    spaceStartLine: "SPACE starts the round once enough players are connected.",
    setupControlsLine: "This game has setup options that can be configured here.",
    afterRoundSwitchLine: "After the round ends, you can switch freely again.",
    autoStartsWhenReadyLine: "As soon as everyone is ready again, the round starts automatically.",
    readyVisibleLine: "Readiness and start status stay visible here.",
    setupFollowsTitle: "Setup Next",
    readyToStartTitle: "Можно начинать",
    backToMenu: "В меню",
    backToMenuShort: "Меню",
    gameLobbySubtitle: "Настройте раунд и начните вместе.",
    gameLobbySetupTitle: "Настройки раунда",
    characterSelecting: "Выбирает персонажа",
    morePlayers: (count: number) => `+${count} more players`,
    errorLabel: "Ошибка",
    roomPrefix: "Комната",
    hostCreatingRoom: "Создаём комнату…",
    hostConnecting: "Подключаемся…",
    scanQr: "Отсканируйте QR или откройте ссылку на телефоне",
    hostPageHint: "Always use the displayed controller link or QR code on the phone.",
    serverOnline: "Сервер доступен",
    serverOffline: "Сервер недоступен",
    readyNextTitle: "Готовы к следующему раунду",
    lifecycle: (phase: RoomLifecycle | string) => {
      switch (phase) {
        case "lobby":
          return "lobby";
        case "game_selected":
          return "game selected";
        case "round_intro":
          return "intro";
        case "countdown":
          return "countdown";
        case "playing":
          return "playing";
        case "locked":
          return "locked";
        case "result":
          return "result";
        case "scoreboard":
          return "scoreboard";
        case "finished":
          return "finished";
        default:
          return phase;
      }
    }
  },
  ...additionalHostText
} satisfies Record<SupportedLanguage, HostText>;

export function getHostText(language: SupportedLanguage | null | undefined): HostText {
  return hostText[normalizeLanguage(language)];
}
