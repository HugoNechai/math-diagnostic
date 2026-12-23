import {
  GraduationCap,
  Brain,
  Target,
  ChartNoAxesCombined,
  ArrowRight,
  Clock,
} from 'lucide-react';

interface Props {
  onStart: () => void;
}

export default function Welcome({ onStart }: Props) {
  return (
    <main className="welcome">
      <div className="hero">
        <div className="eyebrow">
          <GraduationCap size={20} />
          Персональна підготовка до НМТ
        </div>

        <h1>
          Дізнайся свій рівень
          <span> знань з математики</span>
        </h1>

        <p>
          Пройди діагностичний тест, визнач свої
          сильні та слабкі сторони й отримай
          індивідуальний план підготовки.
        </p>

        <button className="primary-button" onClick={onStart}>
          Почати діагностику
          <ArrowRight size={20} />
        </button>

        <div className="test-meta">
          <Clock size={16} />
          15–20 хвилин · 20 завдань · Безкоштовно
        </div>
      </div>

      <div className="feature-grid">
        <article className="feature-card">
          <Brain size={30} />
          <h3>Діагностика знань</h3>
          <p>Перевірка знань за п’ятьма темами.</p>
        </article>

        <article className="feature-card">
          <ChartNoAxesCombined size={30} />
          <h3>Детальний аналіз</h3>
          <p>Визначення тем, які потребують уваги.</p>
        </article>

        <article className="feature-card">
          <Target size={30} />
          <h3>Персональний план</h3>
          <p>Індивідуальні рекомендації для навчання.</p>
        </article>
      </div>
    </main>
  );
}