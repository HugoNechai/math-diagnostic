import type { DiagnosticResult } from '../types';

export interface DiagnosticSession {
  id: string;
  date: string;
  result: DiagnosticResult;
  courseClicked: boolean;
}

const STORAGE_KEY = 'math-diagnostic-sessions';

export function getSessions(): DiagnosticSession[] {
  try {
    const data = localStorage.getItem(STORAGE_KEY);
    return data ? JSON.parse(data) : [];
  } catch {
    return [];
  }
}

export function saveSession(result: DiagnosticResult) {
  const session: DiagnosticSession = {
    id: crypto.randomUUID(),
    date: new Date().toISOString(),
    result,
    courseClicked: false,
  };

  localStorage.setItem(
    STORAGE_KEY,
    JSON.stringify([...getSessions(), session])
  );

  return session.id;
}

export function trackCourseClick(sessionId: string) {
  const sessions = getSessions().map(session =>
    session.id === sessionId
      ? { ...session, courseClicked: true }
      : session
  );

  localStorage.setItem(
    STORAGE_KEY,
    JSON.stringify(sessions)
  );
}

export function getAnalytics() {
  const sessions = getSessions();

  const totalTests = sessions.length;

  const averageScore = totalTests
    ? Math.round(
        sessions.reduce(
          (sum, session) => sum + session.result.percentage,
          0
        ) / totalTests
      )
    : 0;

  const courseClicks = sessions.filter(
    session => session.courseClicked
  ).length;

  const clickRate = totalTests
    ? Math.round(courseClicks / totalTests * 100)
    : 0;

  return {
    sessions,
    totalTests,
    averageScore,
    courseClicks,
    clickRate,
  };
}