// ✎ PERSONALIZE YOUR SCRAPBOOK HERE
// Save this file, then refresh index.html to see the changes.
// Use a pair of backticks (`) around each piece of text, as shown below.

const scrapbook = {
  year: "2026",
  subtitle: `Anim na litrato, ang daming kwento.`,

  // Put your own pictures in the photos folder. The first one opens in
  // the middle, the next one is on the right, and the last is on the left.
  // Copy a block between { and }, to add a photo. Delete a block to remove it.
  // Optional: set focus to "center top" if a face is cut off in the square.
  // Use trimBars only for the five uploads with black space above and below.
  // Remove that line when replacing a picture with a new one.
  photos: [
    {
      file: "photos/01-mrt-lrt.webp",
      caption: `Yung nawala tayo sa mrt/lrt dahil sa sidequest ni gabo`,
      alt: `Mirror selfie of two friends wearing lanyards, one in a plaid shirt and one in a black top.`,
      focus: "50% 48%",
    },
    {
      file: "photos/02-lira.webp",
      caption: `first time nyo magmeet ni lira`,
      alt: `Two friends looking at their phones at a café table under hanging lights and vines.`,
      focus: "50% 43%",
      trimBars: true,
    },
    {
      file: "photos/03-rice-meal.webp",
      caption: `yung time na trinaydor mo ko, usap kase magrice meal eh noh`,
      alt: `A hand holding a stack of coins beside a rice meal, a slice of cake and two iced drinks on a café table.`,
      focus: "50% 55%",
      trimBars: true,
    },
    {
      file: "photos/04-crinkles.webp",
      caption: `yung time na naconvince(crinkles) mo aq maglakad papunta dorm mo para magchikahan`,
      alt: `A box of crinkles and a small card on a glass table outside a café.`,
      focus: "50% 61%",
      trimBars: true,
    },
    {
      file: "photos/05-picha.webp",
      caption: `best day (nitreat mo aq ng picha 🤩) `,
      alt: `A friend holding a phone across the table from a pepperoni pizza and two iced drinks.`,
      focus: "50% 52%",
      trimBars: true,
    },
    {
      file: "photos/06-photobooth.webp",
      caption: `last side quest at kita natin this yr, mag photobooth`,
      alt: `A phone capturing two black-and-white photo strips on the photobooth screen.`,
      focus: "50% 44%",
      trimBars: true,
    },
  ],

  // A blank line starts a new paragraph. Change the greeting and signature too.
  greeting: `Merry Christmas Sam!!`,
  letter: `Thanks sa advices mo this yr, siguro ang pinaka tumatak na sinabi ko sakin is "man up" kaya ayun nagkajowa ako HAHSHAHAHA.

Goodluck this sem. If Mechs din aq siguro lagi tayo magkasama and di mo matataasan scores ko 😝.

Anyways, feel ko ang onti ng sidequests natin this year pero here are my fave sidequest natin HAHAHAHA`,
  closing: ``,
  signature: `Mac`,

  // Optional. Replace this with your own audio path, or use "" to hide the button.
  music: "assets/side-quests.mp3",
};

// Used only by the optional single-file exporter.
if (typeof module !== "undefined") module.exports = scrapbook;
