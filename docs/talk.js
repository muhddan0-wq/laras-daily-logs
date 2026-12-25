// Everything the two of them say in the car and on a date. L is Lara, D is him. "bil" is Lara's own word, a bit like bruh: bil, freaking bil, freaking billiana, what the freak. After the | is what they do while they say it.
// The famous people in here are made up. This file is public, so nothing about anybody real goes in.
const lines = t => t.trim().split('\n').map(l => { const [, w, say, pose] = /^\s*([LD]): (.*?)(?:\s*\|\s*(\w+))?\s*$/.exec(l); return { who: w === 'L' ? 0 : 1, say, pose }; });
const talks = l => l.map(lines);

export const START = talks([`
L: jom! seatbelt on
D: where are we going, boss?
L: just drive, I have the map | map`, `
D: I call DJ
L: you are always DJ
D: because I have taste | laugh
L: okay, play my song first`, `
D: ready, pretty girl?
L: wait, my hair
L: okay NOW ready | jump`]);

export const WAY = talks([`
L: okay, my phone. turn left here | map
D: left left, or your left?
L: bil. there is only ONE left!! | gasp
D: just checking, my navigator | laugh
L: here, you hold it | map`, `
L: it says straight for 2 km | map
D: my favourite kind of road
L: ...freaking bil. it was THAT turning | gasp
D: we take the scenic route
L: you mean lost | laugh
L: here, put it on the dashboard | map`, `
D: is it this junction?
L: the map is loading | map
D: we already passed it
L: it says "make a U-turn" | map
D: story of my life | laugh
L: here, YOU look at it | map`]);

export const CHATS = talks([
/* what she saw on the internet */ `
L: okay so. internet drama
D: here we go | laugh
L: a girl posted her nasi lemak with NO sambal
D: that's illegal | gasp
L: her own mother commented
D: what did she say?
L: "who raised you" | laugh
D: hahaha! I love your news channel | laugh
L: I love my only viewer | love`, `
L: two cats have the same instagram bio
D: ...and?
L: the owners are FIGHTING
D: whose side are we on?
L: Spot's side. always | cross
D: Spot has no instagram
L: that's why she's at peace | laugh
D: you're so cute when you're serious | love
L: bil. stop it. drive | shy`, `
L: someone proposed with a ring in a karipap
D: did she say yes?
L: she ATE it | gasp
D: the ring?? | gasp
L: half the karipap. she's fine. they're married
D: so romantic
L: bil. don't you dare | cross
D: I'd use a curry puff with less curry | laugh
L: ...I'd still say yes | shy`, `
L: people online are arguing. milo first or water first?
D: milo first
L: correct. you may stay | laugh
D: what if I said water?
L: I'd get out of the car
D: it's moving!
L: I'd miss you, but yes | laugh
D: I'd turn back for you every time | love`,
/* famous people he has never heard of */ `
L: did you hear about Syasya Cendol?
D: who?
L: SYASYA CENDOL. from the drama! | gasp
D: is she a dessert?
L: bil! she's an ACTRESS | laugh
D: I only know one star
L: who?
D: she's in my passenger seat | love
L: eee! ...say it again | shy`, `
L: Haziq Teh Ais cut his hair!!
D: nice. who's Haziq?
L: he sang the wedding song
D: which wedding?
L: EVERY wedding | gasp
D: so he's very busy
L: freaking bil. you're hopeless | laugh
D: hopelessly yours | love
L: okay that one was good | shy`, `
L: Datin Kuih Lapis opened a new cafe
D: is that a person or a menu?
L: she has nine layers of drama | laugh
D: and you know all nine?
L: I'm on layer seven
D: tell me at dinner. slowly
L: you really want to know?
D: no. I just like your voice | love
L: I love you, silly | love`, `
L: quiz time. who is Awie Ketupat?
D: a footballer?
L: no
D: a... ketupat? | laugh
L: he hosts a cooking show! he can't cook!
D: like me then
L: you have better arms | shy
D: did you just flirt with me?
L: eyes on the road, sayang | laugh`,
/* films, the scarier the better */ `
D: Pengabdi Setan. which part got you?
L: the BELL | gasp
D: *ting ting*
L: BIL. STOP. I'm holding your arm | gasp
D: that was my plan
L: you screamed louder than me
D: that was the man behind us | laugh
L: we were at home | laugh
D: ...I love watching with you | love`, `
L: rule one of KKN di Desa Penari?
D: don't go to the village
L: rule two?
D: DON'T GO TO THE VILLAGE | gasp
L: and if I want to go?
D: then I'm carrying your bag | love
L: you'd come with me?
D: I'd complain, but yes
L: that's love | love`, `
D: why do they always check the noise?
L: because they have no brain
D: what do WE do?
L: we stay under the blanket | laugh
D: and send Spot?
L: Spot would sell us for fish
D: true | laugh
L: I'd protect you
D: my hero. I love you | love`, `
L: Indonesian ghosts are different
D: they don't play
L: other ghosts say boo
D: these ones know your full name | gasp
L: AAA what the freak! not at NIGHT! | gasp
D: hold my hand then
L: you only want to hold my hand
D: every single day | love`, `
L: that house in Perempuan Tanah Jahanam
D: free house, free village
L: free CURSE
D: still cheaper than KL rent | laugh
L: hahaha!! | laugh
D: I'd live anywhere with you
L: even there?
D: ...anywhere with parking | laugh
L: I love you so much | love`,
/* just because */ `
D: what are you looking at?
L: nothing
D: you're looking at me
L: the view is good on this side | shy
D: hehe. my ears are hot now
L: they're red!! | laugh
D: your fault
L: I love you
D: I love you more | love`, `
L: would you love me if I was a worm?
D: what kind of worm?
L: bil. WHAT KIND?? | gasp
D: I need to buy the right soil
L: ...okay that's sweet
D: a little pot. a tiny blanket
L: and Spot?
D: Spot stays in another room | laugh
L: I love you, worm keeper | love`, `
L: when we're old, will you still DJ?
D: yes. same songs, louder
L: and you still drive?
D: very slowly
D: with one hand, holding yours | love
L: stop, I'm going to cry | cry
D: happy cry?
L: the happiest. I love you | love`, `
L: what were you thinking the day we met?
D: "don't say something stupid"
L: and then?
D: I said something stupid | laugh
L: it was so cute though
D: you laughed
L: I still laugh | laugh
D: best sound in the world. I love you | love`, `
L: if I was a snack, what would I be?
D: karipap
L: why?
D: warm, a bit spicy, I can't stop at one | laugh
L: there's only one of me!
D: that's why I'm keeping you | love
L: ...pull over, I need a hug | shy
D: hug at the next red light | laugh`]);

// Something goes by outside, and one of them has to say something about it. The picture is art/dates/see-<name>.webp.
// `how`: it stands by the road, we overtake it (slow), it overtakes us (fast), or it is up in the sky.
export const ROAD = [
  { see: 'cow', w: 104, how: 'by', say: `
L: LEMBU!! | gasp
D: where?
L: there! look at his face
D: that's me on Mondays | laugh
L: moooo
D: moooo
L: he looked at me. we're friends now | love` },
  { see: 'lorry', w: 190, how: 'slow', say: `
L: read the lorry. READ it
D: "saya pun sesat"
L: hahaha! he's lost too | laugh
D: we are not lost
L: bil. we passed this lorry twice
D: ...he's following us | shy` },
  { see: 'durian', w: 150, how: 'by', say: `
L: DURIAN!! | gasp
D: windows up. windows UP
L: you love durian
D: I love my car more
L: one small box?
D: the smell will live here forever
L: so will I | laugh
D: ...okay, that's fair | love` },
  { see: 'balloons', w: 120, how: 'fast', say: `
L: that uncle has so many balloons!
D: on ONE motorbike | gasp
L: what if he flies away?
D: then he skips the traffic | laugh
L: can I have one?
D: I'll get you the whole uncle
L: no!! just the balloon | laugh` },
  { see: 'myvi', w: 170, how: 'zoom', say: `
D: careful. Myvi behind us
L: how do you know it's a- | gasp
D: told you
L: freaking bil! he didn't even signal! | cross
D: Myvis don't come with signals | laugh
L: and you?
D: I signal for you every time | love` },
  { see: 'cat', w: 110, how: 'by', say: `
L: cat! CAT! stop the car! | gasp
D: sayang, this is a highway
L: she's all alone on the wall
D: she looks very busy
L: I named her Kuih
D: we are NOT taking her home
L: Spot has a sister now | laugh
D: ...what does Kuih eat? | shy` },
  { see: 'cloud', w: 130, how: 'high', say: `
L: that cloud looks like a dumpling
D: that's a rabbit
L: a rabbit eating a dumpling
D: you're just hungry
L: the CLOUD started it | cross
D: dumplings after this? | love
L: you get me | love` },
  { say: `
L: that car's plate says 1437
D: so?
L: 143! I love you!
D: and the 7?
L: seven times a day | shy
D: only seven?? | gasp
L: per minute | laugh` },
  { say: `
L: that salon is called "Hair Force One"
D: stop it | laugh
L: if I open a shop, what's the name?
D: "Sorry, She's Mine"
L: bil. that's not a shop name | shy
D: closed every day. busy loving you | love` },
  { say: `
L: that man is jogging. in THIS heat
D: should we start jogging?
L: ...bil
D: ...
L: anyway. boba? | laugh
D: I thought you'd never ask | love` },
  { say: `
L: that house has a pink gate!
D: you want a pink gate?
L: and a swing. and a cat door
D: and a room for your shoes
L: TWO rooms | jump
D: okay. pink gate, two shoe rooms | love` },
  { say: `
D: every light is red today
L: the lights like us
D: they like your face
L: okay, that was smooth | shy
D: I practised at the last red light | laugh` },
].map(r => ({ ...r, say: lines(r.say) }));

// Little things that happen on the way. dates.js acts them out, in between these.
export const RIDE = Object.fromEntries(Object.entries({
  // she is very, very ticklish. She does not laugh, she screams
  poke: `
D: red light. you know what that means
L: don't you DARE | gasp`, geli: `
L: STOP. it's so geli... | cross
D: I only touched your elbow | laugh
L: my elbow is GELI | cross`, again: `
D: the next car is looking at us | shy
L: good. a witness | cross
L: my turn | laugh`, truce: `
D: okay! okay! green light! | laugh
L: saved by the light
D: truce?
L: truce. hands on the WHEEL | laugh`,
  smell: `
L: ...what is that smell? | gasp
D: what smell
L: freaking billiana. THAT smell | gasp
D: must be the road | shy
L: the road ate four eggs? | cross`, blame: `
D: ...it was Spot | shy
L: look at her face. she's offended | laugh`, seat: `
D: ...it was the seat | shy
L: the seat is offended | laugh`, window: `
L: window. WINDOW!! | gasp
D: sorry, sayang | laugh
L: I still love you. from over here | laugh`,
  song: `
L: this is my SONG | jump
D: go on then, superstar`, words: `
D: those are not the words | laugh
L: they are NOW
D: okay. together. from the top`, tour: `
L: we should go on tour | laugh
D: we'd be home by 9
L: perfect tour | love`,
  stare: `
D: red light. staring contest
L: you're going down. GO`, blink: `
D: you blinked!
L: I did NOT | gasp
D: your eyes are so pretty
L: bil! that's CHEATING | shy`, green: `
D: sorry! sorry! it's green! | gasp
L: I win | laugh
D: I lost the day I met you | love`,
  smooth: `
D: see? this road is so smooth
L: don't say th- | gasp`, hole: `
L: what the freak!! my SOUL left | gasp
D: my tyre!! | cry
L: is there anoth-`, purpose: `
L: bil. you did that one on purpose | cross
D: I did not | laugh
L: you're smiling!
D: you're cute when you fly | love`,
  crunch: `
L: *crunch* | snack
D: what was that?
L: what was what? | snack
D: are you eating in my car? | gasp
L: no | snack
D: there's popcorn on your nose | laugh
L: ...want some? | snack
D: ...yes please`, mess: `
D: now it's OUR mess | laugh
L: I love you, clean car man | love`,
}).map(([k, v]) => [k, lines(v)]));

// How hot the sambal is. Whoever is holding the phone picks, and neither of them can eat anything spicy.
export const SAMBAL = [
  { order: `
D: level 1, please. two of them
L: the baby level | laugh
D: PROUD baby level`, eat: `
L: so good!! | love
D: and not spicy at all | love
L: this is exactly how brave I am | laugh
D: level 1 club forever | laugh` },
  { order: `
L: level 2. we're being wild | laugh
D: who even ARE we`, eat: `
L: mm! a tiny kick
D: my tongue is... awake
L: is it hot or is it me? | shy
D: it's you. but also, water | laugh` },
  { order: `
D: level 3?? are we sure?
L: no | laugh
D: okay. level 3`, eat: `
L: hm. it's fine. it's... | gasp
D: it's coming. I can feel it | gasp
L: rice! give me plain rice! | hot
D: take mine. take ALL of it | hot` },
  { order: `
L: what the freak. who pressed level 4?! | gasp
D: not me!
L: somebody hates us | cry`, eat: `
D: I can hear colours | hot
L: I can't feel my lips | hot
D: still there. still pretty | love
L: WATER first, flirt later | hot` },
  { order: `
L: freaking billiana. level FIVE?! | gasp
D: nobody panic
L: I am panicking | cry
D: makcik is praying for us`, eat: `
D: AIR. AIR!! | hot
L: AAAAAAA | hot
D: I can see my ancestors | hot
L: tell them I said hi | cry
D: they said order level 1 | cry` },
].map(s => ({ order: lines(s.order), eat: lines(s.eat) }));

// She wants him to guess it. He knows. Of course he knows.
export const GUESS = {
  open: lines(`
L: guess what I'm gonna say
D: you're hungry
L: no!
D: you're hungry AND sleepy
L: no!! guess properly | cross`),
  // a hint, and what he makes of it: some of these, never the same twice
  hints: [
    ["it's 3 words", ['nasi goreng ayam?', 'where is Spot?', 'turn left here?', 'extra sambal please?', 'I need toilet?']],
    ['it starts with "I"', ['I... want boba?', 'ice cream... now?', 'I... forgot something?', "it's too hot?"]],
    ['it ends with "you"', ['I... blame you?', 'I... outran you?', 'I can smell you?', 'I... owe you?']],
    ['I say it every night', ['did you lock the door?', "Spot, that's MY pillow?", 'why are you snoring?', 'off the light, please?']],
    ['the middle one is a feeling!!', ['I hungry you?', 'I sleepy you?', 'I confused you?', 'I... itchy you?']],
  ],
  huff: ['NO | gasp', 'bil. | bored', 'freaking bil. NO | cross', 'sayang!! | cross', 'are you serious | cross', "that's not even close | laugh", 'aiyo... | bored', 'you are doing this on purpose | cross'],
  end: lines(`
D: hmmmm. so hard
L: you know it. you KNOW it | cross
D: wait. I think I have it
L: ...yes?
D: I love you | love
L: !!! | shy
L: hehe. I love you too | love
D: I knew since the first hint | laugh
L: I KNOW you did | laugh`),
};

export const REST = talks([`
L: can I put my head here? | cosy
D: that's your spot | cosy
L: Spot will be jealous | cosy
D: hehe. sleep, I'll drive slow | cosy`, `
L: I'm not sleeping | cosy
D: your eyes are closed | cosy
L: I'm listening to the song | cosy
D: okay, sayang | cosy
L: ...zzz | cosy`, `
L: your shoulder is warm | cosy
D: I heated it up for you | cosy
L: five more minutes | cosy
D: we can go round again | cosy
L: I love you | cosy`]);

export const VAPE = {
  ring: ['L: do the ring thing!', 'L: ooooh | jump'], heart: ['L: my turn. watch this', 'D: is that... a heart?? | gasp', 'L: for you | love'],
  dragon: ['D: I am a dragon', 'L: a very small dragon | laugh'], cough: ['L: I can do that too | vape', 'L: *cough cough* | cough', 'D: hahaha! water, water | laugh'],
};
for (const k in VAPE) VAPE[k] = VAPE[k].flatMap(lines);

export const HOME = talks([`
L: that was so fun
D: again next week?
L: again TOMORROW | jump`, `
D: tired?
L: happy tired
D: best kind`, `
L: my feet hurt
D: I'll carry you from the car
L: that's why I said it | laugh`]);

// Each of them once, in another order every time, before any comes back.
const bags = new Map();
export const oneOf = list => { let b = bags.get(list); if (!b?.length) bags.set(list, b = [...list].sort(() => Math.random() - .5)); return b.pop(); };
export const guessing = () => { const some = [1, 2, 3, 4].sort(() => Math.random() - .5).slice(0, 2); return [...GUESS.open, ...GUESS.hints.filter((_, i) => !i || some.includes(i)).flatMap(([hint, wrong]) => lines(`L: ${hint}\nD: ${oneOf(wrong)}\nL: ${oneOf(GUESS.huff)}`)), ...GUESS.end]; };
export const all = () => [START, WAY, CHATS, REST, HOME, ROAD.map(r => r.say), Object.values(RIDE), SAMBAL.map(s => [...s.order, ...s.eat])].flat(2).concat(Object.values(VAPE).flat(), GUESS.open, GUESS.end); // for the self-check
export { lines };
