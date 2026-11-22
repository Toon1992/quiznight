# QuizNight

Een simpele quiz-app in puur HTML/CSS/JavaScript (geen build-stap, geen
dependencies). Open `index.html` gewoon in een browser, of serveer de map
met een eenvoudige static server.

## Structuur

- `index.html` -- alle schermen (start, ronde-intro, vraag, review, einde)
- `css/style.css` -- vormgeving en animaties
- `js/data.js` -- **de enige plek waar quizinhoud staat** (rondes + vragen)
- `js/app.js` -- navigatie/state machine tussen de schermen
- `js/export.js` -- exporteert de huidige vragen als JSON

## Speelvolgorde

1. Tiebreaker (speelt als eerste ronde)
2. Ronde 1 t/m 5

Elke ronde: intro-scherm -> vraag-voor-vraag -> overzicht met antwoorden -> volgende ronde.

## Vragen invullen

Vul `js/data.js` in per ronde. Een vraag ziet er zo uit:

```js
{
  question: "Wat is de hoofdstad van Nederland?",
  options: ["Rotterdam", "Amsterdam", "Utrecht", "Den Haag"], // optioneel, null voor open vraag
  answer: "Amsterdam",
  points: 1,
  image: null, // optioneel pad/URL
}
```

## JSON-export

De knop "Exporteer vragen (JSON)" op het start- en eindscherm downloadt alle
rondes + vragen als `quiznight-questions.json`, zodat ze later elders
herbruikt kunnen worden.
