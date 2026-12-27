import type { LocalizedGameTextMap } from "@open-party-lab/game-core";

export const zeichnenUndErratenText = {
  "de": {
    "displayName": "Zeichnen & Erraten",
    "description": "Eine Person zeichnet auf dem Handy, alle anderen raten das Wort.",
    "visual": {
      "eyebrow": "Zeichnen"
    }
  },
  "en": {
    "displayName": "Снежный рисунок",
    "description": "Один рисует на телефоне, остальные угадывают новогодний рисунок на ТВ.",
    "lobbySetup": {
      "title": "Категория слов",
      "description": "Выберите набор зимних слов.",
      "fields": {
        "category": {
          "label": "Категория",
          "options": {
            "standard": {
              "label": "Семейные",
              "description": "Семейные-friendly drawing words."
            },
            "adult": {
              "label": "18+",
              "description": "Взрослые новогодние ситуации."
            },
            "all": {
              "label": "Все",
              "description": "Семейные and adult words mixed together."
            }
          }
        },
        "roundSeconds": {
          "label": "Секунд на раунд (0 — без ограничения)",
          "description": "Время на угадывание."
        }
      }
    },
    "visual": {
      "eyebrow": "Рисование"
    }
  },
  es: { displayName: "Dibuja y adivina", description: "Una persona dibuja en su celular y las demás adivinan la palabra.", lobbySetup: { title: "Categoría de palabras", description: "Elijan qué palabras pueden aparecer en esta ronda.", fields: { category: { label: "Categoría", options: { standard: { label: "Familiar", description: "Palabras para dibujar aptas para toda la familia." }, adult: { label: "18+", description: "Palabras para fiestas de adultos." }, all: { label: "Todas", description: "Mezcla de palabras familiares y para adultos." } } }, roundSeconds: { label: "Duración en segundos (0 = sin límite)", description: "Elijan cuánto tiempo tienen para adivinar." } } }, visual: { eyebrow: "Dibujo" } },
  fr: { displayName: "Dessine et devine", description: "Une personne dessine sur son téléphone, les autres devinent le mot.", lobbySetup: { title: "Catégorie de mots", description: "Choisissez les mots autorisés pendant cette manche.", fields: { category: { label: "Catégorie", options: { standard: { label: "Tout public", description: "Mots à dessiner adaptés à toute la famille." }, adult: { label: "18+", description: "Mots de soirée pour adultes." }, all: { label: "Tous", description: "Mélange de mots tout public et adultes." } } }, roundSeconds: { label: "Durée en secondes (0 = illimitée)", description: "Choisissez le temps accordé pour deviner." } } }, visual: { eyebrow: "Dessin" } },
  "pt-BR": { displayName: "Desenhe e adivinhe", description: "Uma pessoa desenha no celular enquanto as outras tentam adivinhar a palavra.", lobbySetup: { title: "Categoria de palavras", description: "Escolham quais palavras podem aparecer nesta rodada.", fields: { category: { label: "Categoria", options: { standard: { label: "Para toda a família", description: "Palavras para desenhar adequadas para toda a família." }, adult: { label: "18+", description: "Palavras de festa para adultos." }, all: { label: "Todas", description: "Mistura de palavras para toda a família e adultas." } } }, roundSeconds: { label: "Tempo em segundos (0 = sem limite)", description: "Escolham quanto tempo terão para adivinhar." } } }, visual: { eyebrow: "Desenho" } }
} as const satisfies LocalizedGameTextMap;
