export const AVATAR_COLORS = [
  '#6366f1',
  '#8b5cf6',
  '#ec4899',
  '#ef4444',
  '#f97316',
  '#eab308',
  '#22c55e',
  '#06b6d4',
];

const TASK_BADGE_CLASS: Record<string, string> = {
  'Text Generation': 'task-badge--nlp',
  'Text Classification': 'task-badge--nlp',
  'Fill-Mask': 'task-badge--nlp',
  'Question Answering': 'task-badge--nlp',
  Summarization: 'task-badge--nlp',
  Translation: 'task-badge--nlp',
  'Text-to-Image': 'task-badge--vision',
  'Image-to-Text': 'task-badge--vision',
  'Image Classification': 'task-badge--vision',
  'Automatic Speech Recognition': 'task-badge--audio',
};

export function getAvatarColor(author: string) {
  const hash = author.split('').reduce((acc, c) => acc + c.charCodeAt(0), 0);
  return AVATAR_COLORS[hash % AVATAR_COLORS.length];
}

export function getTaskBadgeClass(task: string) {
  return TASK_BADGE_CLASS[task] ?? 'task-badge--other';
}

export function formatCount(n: number): string {
  if (n >= 1_000_000) return `${(n / 1_000_000).toFixed(1)}M`;
  if (n >= 1_000) return `${(n / 1_000).toFixed(1)}k`;
  return String(n);
}
