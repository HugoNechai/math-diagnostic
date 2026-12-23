import type {
  Question,
  Answer,
  Topic,
  TopicResult,
  DiagnosticResult,
} from '../types';

export function analyzeResults(
  questions: Question[],
  answers: Answer[]
): DiagnosticResult {
  const answerMap = new Map(
    answers.map(a => [a.questionId, a.selectedAnswer])
  );

  const topics = [...new Set(questions.map(q => q.topic))];

  const topicResults: TopicResult[] = topics.map(topic => {
    const items = questions.filter(q => q.topic === topic);

    const correct = items.filter(
      q => answerMap.get(q.id) === q.correctAnswer
    ).length;

    const percentage = Math.round(
      (correct / items.length) * 100
    );

    return {
      topic,
      correct,
      total: items.length,
      percentage,
      status:
        percentage >= 80 ? 'strong' :
        percentage >= 50 ? 'medium' : 'weak',
    };
  });

  const correctAnswers = topicResults.reduce(
    (sum, topic) => sum + topic.correct, 0
  );

  const weakTopics: Topic[] = topicResults
    .filter(t => t.status === 'weak')
    .sort((a, b) => a.percentage - b.percentage)
    .map(t => t.topic);

  return {
    totalQuestions: questions.length,
    correctAnswers,
    percentage: questions.length
      ? Math.round(correctAnswers / questions.length * 100)
      : 0,
    topics: topicResults,
    weakTopics,
  };
}