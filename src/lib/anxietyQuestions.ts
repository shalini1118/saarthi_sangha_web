
export interface Option {
  text: string;
  value: number;
}

export interface Question {
  id: number;
  text: string;
  options: Option[];
}

// The main 7 GAD-7 questions
export const gad7Questions: Question[] = [
  {
    id: 1,
    text: 'Feeling nervous, anxious, or on edge',
    options: [
      { text: 'Not at all', value: 0 },
      { text: 'Several days', value: 1 },
      { text: 'More than half the days', value: 2 },
      { text: 'Nearly every day', value: 3 },
    ],
  },
  {
    id: 2,
    text: 'Not being able to stop or control worrying',
    options: [
      { text: 'Not at all', value: 0 },
      { text: 'Several days', value: 1 },
      { text: 'More than half the days', value: 2 },
      { text: 'Nearly every day', value: 3 },
    ],
  },
  {
    id: 3,
    text: 'Worrying too much about different things',
    options: [
      { text: 'Not at all', value: 0 },
      { text: 'Several days', value: 1 },
      { text: 'More than half the days', value: 2 },
      { text: 'Nearly every day', value: 3 },
    ],
  },
  {
    id: 4,
    text: 'Trouble relaxing',
    options: [
      { text: 'Not at all', value: 0 },
      { text: 'Several days', value: 1 },
      { text: 'More than half the days', value: 2 },
      { text: 'Nearly every day', value: 3 },
    ],
  },
  {
    id: 5,
    text: 'Being so restless that it is hard to sit still',
    options: [
      { text: 'Not at all', value: 0 },
      { text: 'Several days', value: 1 },
      { text: 'More than half the days', value: 2 },
      { text: 'Nearly every day', value: 3 },
    ],
  },
  {
    id: 6,
    text: 'Becoming easily annoyed or irritable',
    options: [
      { text: 'Not at all', value: 0 },
      { text: 'Several days', value: 1 },
      { text: 'More than half the days', value: 2 },
      { text: 'Nearly every day', value: 3 },
    ],
  },
  {
    id: 7,
    text: 'Feeling afraid, as if something awful might happen',
    options: [
      { text: 'Not at all', value: 0 },
      { text: 'Several days', value: 1 },
      { text: 'More than half the days', value: 2 },
      { text: 'Nearly every day', value: 3 },
    ],
  },
];

// The final functional impairment question
export const functionalImpairmentQuestion: Question = {
    id: 8, // Unique ID
    text: 'If you checked any problems, how difficult have they made it for you to do your work, take care of things at home, or get along with other people?',
    options: [
        { text: 'Not difficult at all', value: 0 },
        { text: 'Somewhat difficult', value: 1 },
        { text: 'Very difficult', value: 2 },
        { text: 'Extremely difficult', value: 3 },
    ]
}