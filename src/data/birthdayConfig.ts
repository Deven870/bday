export const birthdayConfig = {
  recipientName: '',
  birthdayDate: '',
  pin: '2412',
  interactions: {
    noMessages: [
      'Wait, you have to see this one! 😤',
      'The squad has already prepared the surprise...',
      'Okay, last chance to say YES? 🥺',
    ],
    choosePrompt: 'Choose wisely... the squad is watching!',
    acceptedMessage: 'YES! The birthday magic is unlocked! ✨',
    secretMessage: 'The whole squad says: Happy Birthday! May your next chapter be legendary.',
  },
  blackCloverGreetings: {
    asta: { name: 'Asta', line: 'No giving up! This birthday is going to be legendary!' },
  },
  celebration: {
    wish: 'Wishing you a day full of magic, laughter, and all your favorite things.',
  },
  letter: {
    title: 'To my favourite person...',
    closedPrompt: 'There is a letter waiting. Tap the envelope to open it.',
    body: `Happiest Birthday, My Safe Person! ❤️

Dear Sanya,
From being little girls of three or four to watching each other grow into the women we are today, we have come such a long way. Back then, I had no idea that you would become such an irreplaceable part of my life that I wouldn't be able to imagine it without you. 🫂

Watching you grow into this beautiful, kind and strong woman makes me incredibly proud. There is so much about you that I adore, admire and learn from every single day.

Thank you for being my constant in this chaotic life, for listening to my endless problems, accepting me for who I am, encouraging me to become a better person, and saving me from my countless dumb mistakes. Thank you for being so patient with me, even when I test every ounce of your patience. 🙈

I know this birthday feels a little different, and it's okay if today doesn't feel as happy as birthdays are supposed to. I wish I could be there beside you, hold you tight and make everything feel a little lighter. But until I can, I'm sending you the warmest hugs and all the love in the world. ❤️

I hope life is gentle with you and brings you countless reasons to smile again. You deserve every beautiful thing this world has to offer, and I hope you never forget how deeply loved and incredibly special you are. 🧿

No matter how life changes, how old we grow, or how far apart we are, you'll always have me in your corner.

I love you, bro, more than words could ever describe. Here's to growing old together and never outgrowing our friendship.

*Happy Birthday, my forever person! 🫶🏻*`,
    signature: 'YOUR SIGNATURE GOES HERE',
  },
  finalMessage: 'May all your birthday wishes come true...',
  date: {
    fallbackLabel: 'ADD YOUR DATE',
  },
  audio: {
    birthday: {
      label: 'Birthday soundtrack',
      src: encodeURI('/Jaane Kyun Dostana Original Motion Picturetrack 320 Kbps.mp3'),
    },
    ambient: {
      label: 'Ambient birthday music',
      src: encodeURI('/Bruno_Mar_-_Count_On_Me_(mp3.pm).mp3'),
    },
  },
} as const
