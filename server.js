'use strict';

const express = require('express');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

const jokes = [
  { setup: "Why don't scientists trust atoms?", punchline: "Because they make up everything!" },
  { setup: "Why did the scarecrow win an award?", punchline: "Because he was outstanding in his field!" },
  { setup: "Why don't eggs tell jokes?", punchline: "They'd crack each other up!" },
  { setup: "What do you call a fake noodle?", punchline: "An impasta!" },
  { setup: "Why did the bicycle fall over?", punchline: "Because it was two-tired!" },
  { setup: "What do you call cheese that isn't yours?", punchline: "Nacho cheese!" },
  { setup: "Why can't you give Elsa a balloon?", punchline: "Because she'll let it go!" },
  { setup: "What do you call a sleeping dinosaur?", punchline: "A dino-snore!" },
  { setup: "Why did the golfer bring an extra pair of pants?", punchline: "In case he got a hole in one!" },
  { setup: "What do you call a fish without eyes?", punchline: "A fsh!" },
  { setup: "Why did the math book look so sad?", punchline: "Because it had too many problems!" },
  { setup: "What do you call a bear with no teeth?", punchline: "A gummy bear!" },
  { setup: "Why did the coffee file a police report?", punchline: "It got mugged!" },
  { setup: "What do you call a lazy kangaroo?", punchline: "A pouch potato!" },
  { setup: "Why do cows wear bells?", punchline: "Because their horns don't work!" },
  { setup: "What do you call a snowman with a six-pack?", punchline: "An abominable snowman!" },
  { setup: "Why did the tomato turn red?", punchline: "Because it saw the salad dressing!" },
  { setup: "What do you call a dog magician?", punchline: "A labracadabrador!" },
  { setup: "Why did the stadium get hot after the game?", punchline: "All the fans left!" },
  { setup: "What do you call a pig that does karate?", punchline: "A pork chop!" },
  { setup: "Why did the bicycle keep falling over?", punchline: "It was tired of standing around!" },
  { setup: "What do you call a dinosaur that crashes their car?", punchline: "Tyrannosaurus wrecks!" },
  { setup: "Why don't scientists trust stairs?", punchline: "Because they're always up to something!" },
  { setup: "What do you call an alligator in a vest?", punchline: "An investigator!" },
  { setup: "Why did the invisible man turn down the job offer?", punchline: "He couldn't see himself doing it!" },
  { setup: "What do you call a factory that makes okay products?", punchline: "A satisfactory!" },
  { setup: "Why did the nurse need a red pen at work?", punchline: "In case she needed to draw blood!" },
  { setup: "What do you call a cow on a trampoline?", punchline: "A milkshake!" },
  { setup: "Why did the computer go to the doctor?", punchline: "Because it had a virus!" },
  { setup: "What do you call a pile of cats?", punchline: "A meow-ntain!" },
  { setup: "Why can't a nose be 12 inches long?", punchline: "Because then it would be a foot!" },
  { setup: "What do you call a sleeping bull?", punchline: "A bulldozer!" },
  { setup: "Why did the calendar go to therapy?", punchline: "It had too many dates!" },
  { setup: "What do you call a fish that wears a crown?", punchline: "King of the sea-bass!" },
  { setup: "Why did the orange stop rolling down the hill?", punchline: "It ran out of juice!" },
  { setup: "What do you call a skeleton who won't fight?", punchline: "A chicken bone!" },
  { setup: "Why did the cookie go to the doctor?", punchline: "Because it was feeling crumby!" },
  { setup: "What do you call a pony with a cough?", punchline: "A little horse!" },
  { setup: "Why did the music teacher need a ladder?", punchline: "To reach the high notes!" },
  { setup: "What do you call a really funny mountain?", punchline: "Hill-arious!" },
  { setup: "Why did the golfer wear two pairs of pants?", punchline: "In case he got a hole in one!" },
  { setup: "What do you call a ghost's true love?", punchline: "His ghoul-friend!" },
  { setup: "Why did the photon check in without any luggage?", punchline: "Because it was traveling light!" },
  { setup: "What do you call a vampire who cooks?", punchline: "Count Spatula!" },
  { setup: "Why did the teacher wear sunglasses to school?", punchline: "Because her students were so bright!" },
  { setup: "What do you call a nervous witch?", punchline: "A twitch!" },
  { setup: "Why did the belt go to prison?", punchline: "For holding up a pair of pants!" },
  { setup: "What do you call a cold dog sitting on a bunny?", punchline: "A chilly dog on a bun!" },
  { setup: "Why did the frog take the bus to work?", punchline: "His car got toad away!" },
  { setup: "What do you call a duck that gets all A's?", punchline: "A wise quacker!" },
  { setup: "Why did the scarecrow get promoted?", punchline: "He was outstanding in his field — again!" },
  { setup: "What do you call a man with a rubber toe?", punchline: "Roberto!" },
  { setup: "Why did the banana go to the doctor?", punchline: "Because it wasn't peeling well!" },
  { setup: "What do you call a group of musical whales?", punchline: "An orca-stra!" },
  { setup: "Why don't skeletons fight each other?", punchline: "They don't have the guts!" },
  { setup: "What do you call a really loud dinosaur?", punchline: "A Tyranno-ROAR-us!" },
];

function getDailyJoke() {
  const today = new Date();
  const seed = today.getFullYear() * 10000 + (today.getMonth() + 1) * 100 + today.getDate();
  const index = seed % jokes.length;
  return { ...jokes[index], id: index };
}

function getRandomJoke(excludeId) {
  let index;
  do {
    index = Math.floor(Math.random() * jokes.length);
  } while (index === excludeId && jokes.length > 1);
  return { ...jokes[index], id: index };
}

app.use(express.static(path.join(__dirname, 'public')));

app.get('/api/joke/today', (req, res) => {
  res.json(getDailyJoke());
});

app.get('/api/joke/random', (req, res) => {
  const excludeId = req.query.exclude !== undefined ? parseInt(req.query.exclude, 10) : -1;
  res.json(getRandomJoke(excludeId));
});

app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

app.listen(PORT, () => {
  console.log(`Joke of the Day server running on port ${PORT}`);
});
