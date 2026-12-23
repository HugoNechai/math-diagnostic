import type { DiagnosticResult } from '../types';
import {
  courses,
  learningModules,
  topicNames,
} from '../data/courses';

export function generateRecommendations(
  result: DiagnosticResult
) {
  const priorityTopics = result.topics
    .filter(topic => topic.percentage < 80)
    .sort((a, b) => a.percentage - b.percentage);

  const learningPlan = priorityTopics.map(
    (topic, index) => ({
      order: index + 1,
      topic: topic.topic,
      title: topicNames[topic.topic],
      percentage: topic.percentage,
      priority:
        topic.percentage < 50 ? 'high' : 'medium',
      modules: learningModules[topic.topic],
    })
  );

  const onlyGeometry =
    priorityTopics.length === 1 &&
    priorityTopics[0].topic === 'geometry';

  const recommendedCourse =
    priorityTopics.length === 0
      ? null
      : courses.find(
          course =>
            course.id === (onlyGeometry ? 'geometry' : 'nmt')
        ) ?? null;

  return {
    learningPlan,
    recommendedCourse,
    needsPreparation: priorityTopics.length > 0,
  };
}