/** Quotations are King James Version text, checked against bible-api.com (translation=kjv). */
export interface Verse {
  text: string;
  ref: string;
}

export const VERSES = {
  youth: {
    text: 'Let no man despise thy youth; but be thou an example of the believers, in word, in conversation, in charity, in spirit, in faith, in purity.',
    ref: '1 Timothy 4:12',
  },
  creator: {
    text: 'Remember now thy Creator in the days of thy youth',
    ref: 'Ecclesiastes 12:1',
  },
  unity: {
    text: 'Behold, how good and how pleasant it is for brethren to dwell together in unity!',
    ref: 'Psalm 133:1',
  },
  iron: {
    text: 'Iron sharpeneth iron; so a man sharpeneth the countenance of his friend.',
    ref: 'Proverbs 27:17',
  },
  stedfast: {
    text: 'And they continued stedfastly in the apostles’ doctrine and fellowship, and in breaking of bread, and in prayers.',
    ref: 'Acts 2:42',
  },
  striving: {
    text: 'stand fast in one spirit, with one mind striving together for the faith of the gospel',
    ref: 'Philippians 1:27',
  },
  provoke: {
    text: 'And let us consider one another to provoke unto love and to good works',
    ref: 'Hebrews 10:24',
  },
  lamp: {
    text: 'Thy word is a lamp unto my feet, and a light unto my path.',
    ref: 'Psalm 119:105',
  },
  kingdom: {
    text: 'But seek ye first the kingdom of God, and his righteousness; and all these things shall be added unto you.',
    ref: 'Matthew 6:33',
  },
  anchor: {
    text: 'Which hope we have as an anchor of the soul, both sure and stedfast',
    ref: 'Hebrews 6:19',
  },
} as const satisfies Record<string, Verse>;

export const ALL_VERSES: readonly Verse[] = Object.values(VERSES);
