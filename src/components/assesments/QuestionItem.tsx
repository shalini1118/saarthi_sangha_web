// src/components/assessment/QuestionItem.tsx
'use client';

import { Question } from '@/lib/anxietyQuestions';
import { useAssessmentStore } from '@/store/assessmentStore';
import { Label } from '@/components/ui/label';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

interface QuestionItemProps {
  question: Question;
}

export const QuestionItem = ({ question }: QuestionItemProps) => {
  const { setAnswer, answers } = useAssessmentStore();
  const currentAnswer = answers[question.id]?.toString();

  return (
    <Card className="mb-6">
      <CardHeader>
        <CardTitle className="text-lg font-medium">{question.text}</CardTitle>
      </CardHeader>
      <CardContent>
        <RadioGroup
          value={currentAnswer}
          onValueChange={(value) => setAnswer(question.id, parseInt(value))}
          className="grid grid-cols-2 gap-4 md:grid-cols-4"
        >
          {question.options.map((option) => (
            <div key={option.value} className="flex items-center space-x-2">
              <RadioGroupItem value={option.value.toString()} id={`${question.id}-${option.value}`} />
              <Label htmlFor={`${question.id}-${option.value}`}>{option.text}</Label>
            </div>
          ))}
        </RadioGroup>
      </CardContent>
    </Card>
  );
};