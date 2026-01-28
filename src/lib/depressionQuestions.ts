
import { Question } from './anxietyQuestions';
export const phq9Questions: Question[] = [
  {
    id: 1,
    text: 'Little interest or pleasure in doing things',
    options: [
      { text: 'Not at all', value: 0 },
      { text: 'Several days', value: 1 },
      { text: 'More than half the days', value: 2 },
      { text: 'Nearly every day', value: 3 },
    ],
  },
  {
    id: 2,
    text: 'Feeling down, depressed, or hopeless',
    options: [
      { text: 'Not at all', value: 0 },
      { text: 'Several days', value: 1 },
      { text: 'More than half the days', value: 2 },
      { text: 'Nearly every day', value: 3 },
    ],
  },
  {
    id: 3,
    text: 'Trouble falling or staying asleep, or sleeping too much',
    options: [
      { text: 'Not at all', value: 0 },
      { text: 'Several days', value: 1 },
      { text: 'More than half the days', value: 2 },
      { text: 'Nearly every day', value: 3 },
    ],
  },
  {
    id: 4,
    text: 'Feeling tired or having little energy',
    options: [
      { text: 'Not at all', value: 0 },
      { text: 'Several days', value: 1 },
      { text: 'More than half the days', value: 2 },
      { text: 'Nearly every day', value: 3 },
    ],
  },
  {
    id: 5,
    text: 'Poor appetite or overeating',
    options: [
      { text: 'Not at all', value: 0 },
      { text: 'Several days', value: 1 },
      { text: 'More than half the days', value: 2 },
      { text: 'Nearly every day', value: 3 },
    ],
  },
  {
    id: 6,
    text: 'Feeling bad about yourself—or that you are a failure or have let yourself or your family down',
    options: [
      { text: 'Not at all', value: 0 },
      { text: 'Several days', value: 1 },
      { text: 'More than half the days', value: 2 },
      { text: 'Nearly every day', value: 3 },
    ],
  },
  {
    id: 7,
    text: 'Trouble concentrating on things, such as reading the newspaper or watching television',
    options: [
      { text: 'Not at all', value:0 },
      { text: 'Several days', value: 1 },
      { text: 'More than half the days', value: 2 },
      { text: 'Nearly every day', value: 3 },
    ],
  },
  {
    id: 8,
    text: 'Moving or speaking so slowly that other people could have noticed. Or the opposite—being so figety or restless that you have been moving around a lot more than usual',
    options: [
      { text: 'Not at all', value: 0 },
      { text: 'Several days', value: 1 },
      { text: 'More than half the days', value: 2 },
      { text: 'Nearly every day', value: 3 },
    ],
  },
  {
    id: 9,
    text: 'Thoughts that you would be better off dead, or of hurting yourself',
    options: [
      { text: 'Not at all', value: 0 },
      { text: 'Several days', value: 1 },
      { text: 'More than half the days', value: 2 },
      { text: 'Nearly every day', value: 3 },
    ],
  },
];

// This is the 10th question. It is typically not included in the total score but provides
// important context about functional impairment. We'll keep it separate for now.
export const phq9FunctionalImpairmentQuestion: Question = {
    id: 10,
    text: 'If you checked off any problems, how difficult have they made it for you to do your work, take care of things at home, or get along with other people?',
    options: [
        { text: 'Not difficult at all', value: 0 },
        { text: 'Somewhat difficult', value: 1 },
        { text: 'Very difficult', value: 2 },
        { text: 'Extremely difficult', value: 3 },
    ]
}