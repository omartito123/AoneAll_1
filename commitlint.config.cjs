/** @type {import('@commitlint/types').UserConfig} */
module.exports = {
  extends: ['@commitlint/config-conventional'],
  rules: {
    'type-enum': [
      2,
      'always',
      [
        'feat',     // New feature
        'fix',      // Bug fix
        'ui',       // UI/visual change
        'refactor', // Code restructure
        'ai',       // AI/ML logic change
        'db',       // Database schema/query change
        'api',      // API contract change
        'config',   // Configuration/environment change
        'test',     // Test addition/modification
        'docs',     // Documentation
        'perf',     // Performance improvement
        'ci',       // CI/CD workflow change
        'chore',    // Maintenance/tooling
        'revert',   // Revert a commit
        'iot',      // IoT service change
        'security', // Security change
      ],
    ],
    'scope-case': [2, 'always', 'kebab-case'],
    'subject-case': [2, 'always', 'lower-case'],
    'subject-max-length': [2, 'always', 100],
    'body-max-line-length': [2, 'always', 200],
    'header-max-length': [2, 'always', 120],
  },
  prompt: {
    questions: {
      type: {
        description: 'Select the type of change',
      },
      scope: {
        description: 'What is the scope? (e.g. transport, restaurant, auth)',
      },
      subject: {
        description: 'Write a short description (imperative, lowercase)',
      },
    },
  },
};
