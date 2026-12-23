import { useState } from 'react';
import { GraduationCap, LayoutDashboard } from 'lucide-react';

import Welcome from './components/Welcome';
import DiagnosticTest from './components/DiagnosticTest';
import Results from './components/Results';
import TeacherDashboard from './components/TeacherDashboard';

import { questions } from './data/questions';
import { analyzeResults } from './engine/diagnostic';
import { saveSession } from './engine/analytics';

import type { Answer, DiagnosticResult } from './types';

import './App.css';

type Page = 'welcome' | 'test' | 'results' | 'dashboard';

function App() {
  const [page, setPage] = useState<Page>('welcome');
  const [answers, setAnswers] = useState<Answer[]>([]);
  const [result, setResult] = useState<DiagnosticResult | null>(null);
  const [sessionId, setSessionId] = useState<string | null>(null);

  function navigate(nextPage: Page) {
    setPage(nextPage);
    window.scrollTo({ top: 0, behavior: 'instant' });
  }

  function startTest() {
    setAnswers([]);
    setResult(null);
    setSessionId(null);
    navigate('test');
  }

  function completeTest(completedAnswers: Answer[]) {
    const diagnosticResult = analyzeResults(
      questions,
      completedAnswers
    );

    setAnswers(completedAnswers);
    setResult(diagnosticResult);

    try {
      setSessionId(saveSession(diagnosticResult));
    } catch {
      setSessionId(null);
    }

    navigate('results');
  }

  return (
    <div className="app">
      <header className="app-header">
        <button
          className="brand"
          onClick={() => navigate('welcome')}
        >
          <div className="brand-icon">
            <GraduationCap size={26} />
          </div>

          <div>
            <strong>Math Diagnostic</strong>
            <small>Персональна підготовка до НМТ</small>
          </div>
        </button>

        <button
          className="dashboard-button"
          onClick={() => navigate('dashboard')}
        >
          <LayoutDashboard size={18} />
          Кабінет викладача
        </button>
      </header>

      {page === 'welcome' && (
        <Welcome onStart={startTest} />
      )}

      {page === 'test' && (
        <DiagnosticTest
          onComplete={completeTest}
          onExit={() => navigate('welcome')}
        />
      )}

      {page === 'results' && result && (
        <Results
          result={result}
          answers={answers}
          sessionId={sessionId}
          onRestart={startTest}
        />
      )}

      {page === 'dashboard' && (
        <TeacherDashboard
          onBack={() => navigate('welcome')}
        />
      )}

      <footer className="app-footer">
        <strong>Math Diagnostic</strong>
        <p>Незалежний демонстраційний прототип</p>
        <small>
          Концепція персональної діагностики знань
          та підготовки до НМТ.
        </small>
      </footer>
    </div>
  );
}

export default App;