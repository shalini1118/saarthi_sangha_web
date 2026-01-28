
export interface Option {
  text: string;
  value: number; // 0 for 'At no time' up to 5 for 'All of the time'
}

export interface Question {
  id: number;
  text: string;
  options: Option[];
}

const who5Options: Option[] = [
  { text: 'All of the time', value: 5 },
  { text: 'Most of the time', value: 4 },
  { text: 'More than half of the time', value: 3 },
  { text: 'Less than half of the time', value: 2 },
  { text: 'Some of the time', value: 1 },
  { text: 'At no time', value: 0 },
];

export const who5Questions: Question[] = [
  {
    id: 1,
    text: 'I have felt cheerful and in good spirits',
    options: who5Options,
  },
  {
    id: 2,
    text: 'I have felt calm and relaxed',
    options: who5Options,
  },
  {
    id: 3,
    text: 'I have felt active and vigorous',
    options: who5Options,
  },
  {
    id: 4,
    text: 'I woke up feeling fresh and rested',
    options: who5Options,
  },
  {
    id: 5,
    text: 'My daily life has been filled with things that interest me',
    options: who5Options,
  },
];