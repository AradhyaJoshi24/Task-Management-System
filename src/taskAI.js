function suggestTaskMeta(text) {
  const lower = text.toLowerCase();
  const categories = [
    { name: 'Planning', keywords: ['plan', 'roadmap', 'strategy', 'timeline'] },
    { name: 'Development', keywords: ['build', 'code', 'deploy', 'implement', 'debug'] },
    { name: 'Design', keywords: ['design', 'ux', 'ui', 'prototype', 'mockup'] },
    { name: 'Operations', keywords: ['deploy', 'monitor', 'operate', 'support'] },
    { name: 'Research', keywords: ['research', 'study', 'investigate', 'analyze'] },
  ];

  const priorities = [
    { name: 'high', keywords: ['urgent', 'asap', 'critical', 'important', 'blocker'] },
    { name: 'medium', keywords: ['soon', 'next', 'important', 'priority'] },
    { name: 'low', keywords: ['later', 'optional', 'nice', 'whenever', 'low'] },
  ];

  const category = categories.find((cat) => cat.keywords.some((keyword) => lower.includes(keyword)))?.name || 'General';
  const priority = priorities.find((prio) => prio.keywords.some((keyword) => lower.includes(keyword)))?.name || 'medium';
  const effort = Math.min(Math.max(1, Math.floor(text.length / 45)), 5);

  return { category, priority, effort };
}

module.exports = { suggestTaskMeta };
