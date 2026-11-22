/**
 * QuizNight data model.
 *
 * Structure:
 *   QUIZ.rounds is an ordered array -- the PLAY ORDER.
 *   Tiebreaker plays first, then round 1..5.
 *
 * Each round:
 *   {
 *     id: string            unique slug, used in URLs/exports
 *     kind: "tiebreaker" | "round"
 *     number: number|null   display number (null for tiebreaker)
 *     title: string          shown on the round intro screen
 *     subtitle: string       short teaser line under the title
 *     questions: Question[]
 *   }
 *
 * Each Question:
 *   {
 *     question: string
 *     options: string[]|null   multiple-choice options, or null for open answer
 *     answer: string           the correct answer (must match one of options if options is set)
 *     points: number
 *     image: string|null       optional image URL/path shown with the question
 *   }
 *
 * Fill in real questions round by round -- this file is intentionally the
 * only place that holds quiz content, so it can be edited or JSON-exported
 * independently of the app logic in app.js.
 */

const QUIZ = {
  title: "QuizNight",
  rounds: [
    {
      id: "tiebreaker",
      kind: "tiebreaker",
      number: null,
      title: "Tiebreaker",
      subtitle: "Welke vogel is dit? Negen vogels, drie keer een addertje onder het gras.",
      questions: [
        {
          question: "Welke vogel is dit?",
          options: null,
          answer: "Flamingo",
          points: 1,
          image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b2/Lightmatter_flamingo.jpg/330px-Lightmatter_flamingo.jpg?utm_source=nl.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
        },
        {
          question: "Welke vogel is dit?",
          options: null,
          answer: "Kip",
          points: 1,
          image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/84/Male_and_female_chicken_sitting_together.jpg/330px-Male_and_female_chicken_sitting_together.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
        },
        {
          question: "Welke vogel is dit? (lastig -- zelfs ervaren vogelaars twijfelen hier)",
          options: null,
          answer: "Kleine Karekiet",
          points: 3,
          image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3d/Acrocephalus_scirpaceus_Vlaskop_cropped.jpg/330px-Acrocephalus_scirpaceus_Vlaskop_cropped.jpg?utm_source=nl.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
        },
        {
          question: "Welke vogel is dit?",
          options: null,
          answer: "Pinguïn",
          points: 1,
          image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a3/Aptenodytes_forsteri_-Snow_Hill_Island%2C_Antarctica_-adults_and_juvenile-8.jpg/330px-Aptenodytes_forsteri_-Snow_Hill_Island%2C_Antarctica_-adults_and_juvenile-8.jpg?utm_source=nl.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
        },
        {
          question: "Welke vogel is dit?",
          options: null,
          answer: "Kip",
          points: 1,
          image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/60/Rooster_portrait2.jpg/500px-Rooster_portrait2.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
        },
        {
          question: "Welke vogel is dit? (lastig -- dit is de klassieke 'onmogelijk te onderscheiden van zijn neefje' vogel)",
          options: null,
          answer: "Fitis",
          points: 3,
          image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/68/Willow_warbler_UK09.JPG/330px-Willow_warbler_UK09.JPG?utm_source=nl.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
        },
        {
          question: "Welke vogel is dit?",
          options: null,
          answer: "Duif",
          points: 1,
          image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5a/Wood.pigeon.2.arp.750pix.jpg/330px-Wood.pigeon.2.arp.750pix.jpg?utm_source=nl.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
        },
        {
          question: "Welke vogel is dit?",
          options: null,
          answer: "Struisvogel",
          points: 1,
          image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/92/Ostriches_cape_point_cropped.jpg/330px-Ostriches_cape_point_cropped.jpg?utm_source=nl.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
        },
        {
          question: "Welke vogel is dit? (lastig -- deze zie je bijna nooit in het wild)",
          options: null,
          answer: "Korhoen",
          points: 3,
          image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/56/016_Wild_Black_Grouse_Riederalp_Switzerland_Photo_by_Giles_Laurent.jpg/500px-016_Wild_Black_Grouse_Riederalp_Switzerland_Photo_by_Giles_Laurent.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
        },
      ],
    },
    {
      id: "round-1",
      kind: "round",
      number: 1,
      title: "Ronde 1",
      subtitle: "Actualiteit -- hoe goed heb jij de voorbije weken opgevolgd?",
      questions: [
        {
          question: "In welke Oekraïense stad vielen minstens 5 doden bij een zware Russische raketaanval deze week, naast een treinstation in Lviv?",
          options: null,
          answer: "Kiev",
          points: 1,
          image: null,
        },
        {
          question: "Welk land schoot deze week een Amerikaanse MQ-9 Predator-drone neer boven de Straat van Hormuz -- al de 58e van dat type?",
          options: null,
          answer: "Iran",
          points: 1,
          image: null,
        },
        {
          question: "Welk Noord-Europees land meldde een schending van zijn luchtruim door een Russische helikopter, na een droneaanval op een Russisch vrachtschip in de Finse Golf?",
          options: null,
          answer: "Finland",
          points: 1,
          image: null,
        },
        {
          question: "Welke internationale klimaattop kreeg deze week kritiek van de EU, die het eindakkoord omschreef als een tekst die 'de wetenschap de rug toekeert'?",
          options: null,
          answer: "COP31",
          points: 1,
          image: null,
        },
        {
          question: "Welk kredietbeoordelaar bevestigde deze week de Belgische rating op A+, maar waarschuwde voor 'hoge politieke onzekerheid'?",
          options: null,
          answer: "Fitch",
          points: 1,
          image: null,
        },
        {
          question: "In welke Belgische gemeente arresteerde de politie deze week twee verdachten na een explosie, met een nog onduidelijk motief?",
          options: null,
          answer: "Niel",
          points: 1,
          image: null,
        },
        {
          question: "Welke voorzitter van een internationale voetbalbond krijgt volgens de UEFA binnenkort een tegenkandidaat voor zijn functie?",
          options: null,
          answer: "Gianni Infantino",
          points: 1,
          image: null,
        },
        {
          question: "In welke drie landen wordt het WK voetbal van 2026 georganiseerd?",
          options: null,
          answer: "Verenigde Staten, Canada en Mexico",
          points: 1,
          image: null,
        },
        {
          question: "Welke groep chemische stoffen, ook gekend als 'forever chemicals', werd deze week in te hoge waarden aangetroffen in Belgische kinderkleding?",
          options: null,
          answer: "PFAS",
          points: 1,
          image: null,
        },
        {
          question: "Welke grote winkelactie eind november hield de Belgische douane deze week bezig, met focus op namaak en productveiligheid?",
          options: null,
          answer: "Black Friday",
          points: 1,
          image: null,
        },
      ],
    },
    {
      id: "round-2",
      kind: "round",
      number: 2,
      title: "Ronde 2",
      subtitle: "",
      questions: [],
    },
    {
      id: "round-3",
      kind: "round",
      number: 3,
      title: "Ronde 3",
      subtitle: "",
      questions: [],
    },
    {
      id: "round-4",
      kind: "round",
      number: 4,
      title: "Ronde 4",
      subtitle: "",
      questions: [],
    },
    {
      id: "round-5",
      kind: "round",
      number: 5,
      title: "Ronde 5",
      subtitle: "",
      questions: [],
    },
  ],
};
