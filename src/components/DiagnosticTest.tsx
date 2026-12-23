import { useState } from 'react';
import { ArrowLeft, ArrowRight, Check } from 'lucide-react';
import { questions } from '../data/questions';
import { topicNames } from '../data/courses';
import type { Answer } from '../types';

interface Props {
  onComplete: (answers: Answer[]) => void;
  onExit: () => void;
}

export default function DiagnosticTest({
  onComplete,
  onExit,
}: Props) {
  const [current, setCurrent] = useState(0);
  const [answers, setAnswers] = useState<Answer[]>([]);

  const question = questions[current];

  const selected = answers.find(
    a => a.questionId === question.id
  )?.selectedAnswer;

  const progress = Math.round(
    (answers.length / questions.length) * 100
  );

  function selectAnswer(index: number) {
    setAnswers(previous => [
      ...previous.filter(
        a => a.questionId !== question.id
      ),
      {
        questionId: question.id,
        selectedAnswer: index,
      },
    ]);
  }

  function nextQuestion() {
    if (selected === undefined) return;

    if (current === questions.length - 1) {
      onComplete(answers);
    } else {
      setCurrent(current + 1);
    }
  }

  return (
    <main className="test-container">
      <div className="test-header">
        <button className="text-button" onClick={onExit}>
          <ArrowLeft size={18} />
          Вийти
        </button>

        <span>
          Завдання {current + 1} з {questions.length}
        </span>
      </div>

      <div className="progress-track">
        <div
          className="progress-fill"
          style={{ width: `${progress}%` }}
        />
      </div>

      <div className="question-card">
        <div className="question-meta">
          <span>{topicNames[question.topic]}</span>
          <span>Рівень {question.difficulty}/3</span>
        </div>

        <h2>{question.text}</h2>

        <div className="answer-options">
          {question.options.map((option, index) => (
            <button
              key={index}
              className={
                selected === index
                  ? 'answer-option selected'
                  : 'answer-option'
              }
              aria-pressed={selected === index}
              onClick={() => selectAnswer(index)}
            >
              <span className="option-letter">
                {String.fromCharCode(65 + index)}
              </span>

              {option}

              {selected === index && <Check size={20} />}
            </button>
          ))}
        </div>

        <div className="question-navigation">
          <button
            className="secondary-button"
            disabled={current === 0}
            onClick={() => setCurrent(current - 1)}
          >
            <ArrowLeft size={18} />
            Назад
          </button>

          <button
            className="primary-button"
            disabled={selected === undefined}
            onClick={nextQuestion}
          >
            {current === questions.length - 1
              ? 'Отримати результат'
              : 'Далі'}

            <ArrowRight size={18} />
          </button>
        </div>
      </div>
    </main>
  );
}