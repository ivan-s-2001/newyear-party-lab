import type { LocalizedGameTextMap } from "@open-party-lab/game-core";

export const tapRaceText = {
  "de": {
    "displayName": "За звездой",
    "description": "Tippe schneller als die anderen bis zum Ziel.",
    "visual": {
      "eyebrow": "Tippen"
    }
  },
  "en": {
    "displayName": "За звездой",
    "description": "Кто быстрее доберётся до вершины и зажжёт новогоднюю звезду?",
    "visual": {
      "eyebrow": "Гонка"
    }
  },
  "es": { "displayName": "За звездой", "description": "Toca más rápido que los demás para llegar primero a la meta.", "visual": { "eyebrow": "Toques" } },
  "fr": { "displayName": "За звездой", "description": "Tapez plus vite que les autres pour franchir la ligne d’arrivée en premier.", "visual": { "eyebrow": "Tapotement" } },
  "pt-BR": { "displayName": "За звездой", "description": "Toque mais rápido que os outros para chegar primeiro à linha de chegada.", "visual": { "eyebrow": "Toques" } }
} as const satisfies LocalizedGameTextMap;
