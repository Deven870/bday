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
    yuno: { name: 'Yuno', line: 'May your next year soar higher than the wind.' },
    noelle: { name: 'Noelle', line: 'A tidal wave of birthday wishes, coming right up.' },
  },
  celebration: {
    wish: 'Wishing you a day full of magic, laughter, and all your favorite things.',
  },
  letter: {
    title: 'To my favourite person...',
    closedPrompt: 'There is a letter waiting. Tap the envelope to open it.',
    body: 'Your personal birthday letter will appear here when you share the wording. Nothing has been invented for this note.',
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
