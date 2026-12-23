import {
  Target,
  BookOpen,
  ArrowRight,
  RotateCcw,
  CheckCircle2,
  AlertCircle,
  BarChart3,
} from 'lucide-react';

import type { DiagnosticResult, Answer } from '../types';
import { topicNames } from '../data/courses';
import { questions } from '../data/questions';
import { generateRecommendations } from '../engine/recommendations';
import { trackCourseClick } from '../engine/analytics';

interface Props {
  result: DiagnosticResult;
  answers: Answer[];
  sessionId: string | null;
  onRestart: () => void;
}

export default function Results({
  result,
  answers,
  sessionId,
  onRestart,
}: Props) {
  const {
    learningPlan,
    recommendedCourse,
    needsPreparation,
  } = generateRecommendations(result);

  const mistakes = questions.filter(
    question =>
      answers.find(a => a.questionId === question.id)
        ?.selectedAnswer !== question.correctAnswer
  );

  function handleCourseClick() {
    if (!sessionId) return;

    try {
      trackCourseClick(sessionId);
    } catch (error) {
      console.warn('Unable to save course click:', error);
    }
  }

  return (
    <main className="results-container">
      <div className="results-heading">
        <div className="eyebrow">
          <CheckCircle2 size={20} />
          Діагностику завершено
        </div>

        <h1>Твій результат</h1>
        <p>
          Персональний аналіз знань та рекомендації
          для подальшого навчання.
        </p>
      </div>

      <section className="stats-grid">
        <article className="stat-card">
          <Target size={24} />
          <span>Загальний результат</span>
          <strong>{result.percentage}%</strong>
        </article>

        <article className="stat-card">
          <CheckCircle2 size={24} />
          <span>Правильні відповіді</span>
          <strong>
            {result.correctAnswers}/{result.totalQuestions}
          </strong>
        </article>

        <article className="stat-card">
          <AlertCircle size={24} />
          <span>Слабкі теми</span>
          <strong>{result.weakTopics.length}</strong>
        </article>
      </section>

      <section className="panel">
        <h2>
          <BarChart3 size={24} />
          Аналіз знань за темами
        </h2>

        {result.topics.map(topic => (
          <div className="topic-row" key={topic.topic}>
            <div className="topic-heading">
              <strong>{topicNames[topic.topic]}</strong>
              <span>
                {topic.correct}/{topic.total} · {topic.percentage}%
              </span>
            </div>

            <div className="progress-track">
              <div
                className={`topic-fill ${topic.status}`}
                style={{ width: `${topic.percentage}%` }}
              />
            </div>

            <small className={`topic-status ${topic.status}`}>
              {topic.status === 'strong'
                ? 'Високий результат'
                : topic.status === 'medium'
                  ? 'Потребує повторення'
                  : 'Потребує особливої уваги'}
            </small>
          </div>
        ))}
      </section>

      <section className="panel">
        <h2>
          <BookOpen size={24} />
          Персональний план навчання
        </h2>

        {!needsPreparation && (
          <p>
            Чудовий результат! Продовжуй практикуватися
            та виконувати складніші завдання.
          </p>
        )}

        {learningPlan.map(item => (
          <article className="learning-item" key={item.topic}>
            <div className="learning-heading">
              <span className="step-number">{item.order}</span>

              <h3>{item.title}</h3>

              <span className={`priority ${item.priority}`}>
                {item.priority === 'high'
                  ? 'Високий пріоритет'
                  : 'Середній пріоритет'}
              </span>
            </div>

            <ul>
              {item.modules.map(module => (
                <li key={module}>{module}</li>
              ))}
            </ul>
          </article>
        ))}
      </section>

      {recommendedCourse && (
        <section className="course-card">
          <div className="eyebrow">
            Рекомендований курс
          </div>

          <h2>{recommendedCourse.title}</h2>

          <p>{recommendedCourse.description}</p>

          <div className="course-price">
            {recommendedCourse.price} грн
            <small> / місяць</small>
          </div>

          <p>
            Курс підібрано відповідно до результатів
            твоєї діагностики.
          </p>

          <a
            className="primary-button"
            href={recommendedCourse.url}
            target="_blank"
            rel="noopener noreferrer"
            onClick={handleCourseClick}
          >
            Переглянути курс
            <ArrowRight size={20} />
          </a>
        </section>
      )}

      <section className="panel">
        <h2>Робота над помилками</h2>

        {mistakes.length === 0 && (
          <p>Усі відповіді правильні!</p>
        )}

        {mistakes.map(question => {
          const answer = answers.find(
            a => a.questionId === question.id
          );

          return (
            <details className="mistake-card" key={question.id}>
              <summary>{question.text}</summary>

              <p>
                Твоя відповідь:{' '}
                <strong>
                  {answer
                    ? question.options[answer.selectedAnswer]
                    : 'Без відповіді'}
                </strong>
              </p>

              <p>
                Правильна відповідь:{' '}
                <strong>
                  {question.options[question.correctAnswer]}
                </strong>
              </p>

              <p>{question.explanation}</p>
            </details>
          );
        })}
      </section>

      <p className="disclaimer">
        Демонстраційна діагностика. Результат є
        орієнтовним і не є офіційною оцінкою НМТ.
      </p>

      <button
        className="secondary-button"
        onClick={onRestart}
      >
        <RotateCcw size={18} />
        Пройти тест повторно
      </button>
    </main>
  );
}