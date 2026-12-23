import {
  ClipboardCheck,
  Target,
  MousePointerClick,
  TrendingUp,
  BarChart3,
  ArrowLeft,
} from 'lucide-react';

import { getAnalytics } from '../engine/analytics';
import { topicNames } from '../data/courses';
import type { Topic } from '../types';

interface Props {
  onBack: () => void;
}

export default function TeacherDashboard({ onBack }: Props) {
  const analytics = getAnalytics();

  const topics = Object.keys(topicNames) as Topic[];

  const topicAnalytics = topics.map(topic => {
    const results = analytics.sessions.flatMap(
      session =>
        session.result.topics.filter(t => t.topic === topic)
    );

    const average = results.length
      ? Math.round(
          results.reduce(
            (sum, result) => sum + result.percentage,
            0
          ) / results.length
        )
      : null;

    return {
      topic,
      name: topicNames[topic],
      average,
    };
  });

  return (
    <main className="dashboard-container">
      <button className="text-button" onClick={onBack}>
        <ArrowLeft size={18} />
        На головну
      </button>

      <div className="results-heading">
        <div className="eyebrow">
          <BarChart3 size={20} />
          Teacher Dashboard
        </div>

        <h1>Аналітика навчання</h1>
        <p>
          Результати діагностики та інтерес до курсів.
        </p>
      </div>

      <section className="stats-grid dashboard-stats">
        <article className="stat-card">
          <ClipboardCheck size={24} />
          <span>Завершені тести</span>
          <strong>{analytics.totalTests}</strong>
        </article>

        <article className="stat-card">
          <Target size={24} />
          <span>Середній результат</span>
          <strong>{analytics.averageScore}%</strong>
        </article>

        <article className="stat-card">
          <MousePointerClick size={24} />
          <span>Переходи до курсів</span>
          <strong>{analytics.courseClicks}</strong>
        </article>

        <article className="stat-card">
          <TrendingUp size={24} />
          <span>Частка переходів</span>
          <strong>{analytics.clickRate}%</strong>
        </article>
      </section>

      <section className="panel">
        <h2>Середній результат за темами</h2>

        {topicAnalytics.map(item => (
          <div className="topic-row" key={item.topic}>
            <div className="topic-heading">
              <strong>{item.name}</strong>
              <span>
                {item.average === null
                  ? 'Немає даних'
                  : `${item.average}%`}
              </span>
            </div>

            <div className="progress-track">
              <div
                className="progress-fill"
                style={{
                  width: `${item.average ?? 0}%`,
                }}
              />
            </div>
          </div>
        ))}
      </section>

      <section className="panel">
        <h2>Останні діагностики</h2>

        {analytics.sessions.length === 0 && (
          <p>Поки що немає завершених тестів.</p>
        )}

        <div className="session-list">
          {[...analytics.sessions]
            .reverse()
            .slice(0, 10)
            .map(session => (
              <article
                className="learning-item"
                key={session.id}
              >
                <div className="topic-heading">
                  <strong>
                    {session.result.percentage}%
                  </strong>

                  <span>
                    {new Date(session.date)
                      .toLocaleString('uk-UA')}
                  </span>
                </div>

                <p>
                  Правильні відповіді:{' '}
                  {session.result.correctAnswers}/
                  {session.result.totalQuestions}
                </p>

                <p>
                  Перехід до курсу:{' '}
                  {session.courseClicked ? 'Так' : 'Ні'}
                </p>
              </article>
            ))}
        </div>
      </section>

      <p className="disclaimer">
        Демонстраційна аналітика. Дані зберігаються
        лише в поточному браузері.
      </p>
    </main>
  );
}