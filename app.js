"use strict";
const game = {
  team1: "Bayern Munich",
  team2: "Borrussia Dortmund",
  players: [
    [
      "Neuer",
      "Pavard",
      "Martinez",
      "Alaba",
      "Davies",
      "Kimmich",
      "Goretzka",
      "Coman",
      "Muller",
      "Gnarby",
      "Lewandowski",
    ],
    [
      "Burki",
      "Schulz",
      "Hummels",
      "Akanji",
      "Hakimi",
      "Weigl",
      "Witsel",
      "Hazard",
      "Brandt",
      "Sancho",
      "Gotze",
    ],
  ],
  score: "4:0",
  scored: ["Lewandowski", "Gnarby", "Lewandowski", "Hummels"],
  date: "Nov 9th, 2037",
  odds: {
    team1: 1.33,
    x: 3.25,
    team2: 6.5,
  },
};
const gameEvents = new Map([
  [17, "⚽️ GOAL"],
  [36, "🔁 Substitution"],
  [47, "⚽️ GOAL"],
  [61, "🔁 Substitution"],
  [64, "🔶 Yellow card"],
  [69, "🔴 Red card"],
  [70, "🔁 Substitution"],
  [72, "🔁 Substitution"],
  [76, "⚽️ GOAL"],
  [80, "⚽️ GOAL"],
  [92, "🔶 Yellow card"],
]);
//! -------------------------------------------------------------------------------
//// Section 09 / Coding Challenge - 1
const [players1, players2] = game.players; //todo Task 1
console.log(players1);
console.log(players2);
const [GKNeuer, ...fieldPlayers] = players1; //todo Task 2
console.log(GKNeuer, fieldPlayers);
const allPlayers = [...players1, ...players2]; //todo Task 3
console.log(allPlayers);
const players1Final = [...players1, "Thiago", "Coutinho", "Perisic"]; //todo Task 4
console.log(players1Final);
const { team1, team2, x: draw } = game.odds; //todo Task 5
console.log(team1, team2, draw);
const TestData = ["Davies", "Muller", "Lewandowski", "Kimmich"];
const printGoals = function (...players) {
  console.log(`${players.length} Scored In This Game (${players})`);
};
printGoals(...game.scored);
printGoals("Davies", "Muller");
team1 < team2 && console.log(`${game.team1} Is More Likely To Win`);
team1 > team2 && console.log(`${game.team2} Is More Likely To Win`);
console.log("------- For Of loop -------");
//! -------------------------------------------------------------------------------
//// Section 09 / Coding Challenge - 2
for (const [i, el] of game.scored.entries()) {
  //todo Task 1
  console.log(`Goal ${i + 1}: ${el}`);
}
const odds = Object.values(game.odds); //todo Task 2
let avg = 0;
for (const i of odds) {
  avg = avg + i;
}
console.log(`Average Of Odds : ${avg / odds.length}`);
const strDef = Object.entries(game.odds); //todo Task 3
for (const [key, values] of strDef) {
  if (game[key] !== undefined) {
    console.log(`Odds Of Victory For ${game?.[key]} Is ${values}`);
  } else {
    console.log(`Odds Of Draw Is ${values}`);
  }
}
const scorers = {}; //todo Bonous Challange
for (const player of game.scored) {
  scorers[player] ? scorers[player]++ : (scorers[player] = 1);
}
console.log(scorers);
//! -------------------------------------------------------------------------------
//// Section 09 / Coding Challenge - 3
const $event = [...new Set(gameEvents.values())]; //todo Task 1
console.log($event);
gameEvents.delete(64); //todo Task 2
console.log(
  `An event happened, on average, every ${90 / gameEvents.size} minutes`,
);

for (const [key, value] of gameEvents) {
  //todo Task 3
  if (key < 45) {
    console.log(`[First Half] ${key}: ${value}`);
  } else {
    console.log(`[Second Half] ${key}: ${value}`);
  }
}
//! -------------------------------------------------------------------------------
//// Section 09 / Coding Challenge - 3
document.body.append(document.createElement("textarea"));
document.body.append(document.createElement("button"));

document.querySelector("button").addEventListener("click", function () {
  const text = document.querySelector("textarea").value;
  const lowerCaseText = text.toLowerCase();
  const splitedText = lowerCaseText.split("\n");
  let trimedSplitedText = [];
  let replacedArray = [];
  let UppercaseText = [];
  for (const trim of splitedText) {
    trimedSplitedText.push(trim.trim());
  }
  for (const cap of trimedSplitedText) {
    let words = cap.split("");
    let index = cap.indexOf("_") + 1;
    words[index] = words[index].toUpperCase();
    UppercaseText.push(words.join(""));
  }
  for (const index of UppercaseText) {
    replacedArray.push(index.replace("_", ""));
  }

  for (let i = 0; i < replacedArray.length; i++) {
    console.log(`${replacedArray[i].padEnd(20)}${"✅".repeat([i + 1])}`);
  }
});
