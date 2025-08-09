module.exports = {
  preset: 'ts-jest',
  testEnvironment: 'node',
  roots: ['<rootDir>/server', '<rootDir>/__tests__/server'],
  testMatch: ['**/__tests__/**/*.test.{js,ts}', '**/server/**/*.test.{js,ts}'],
  collectCoverageFrom: [
    'server/**/*.{js,ts}',
    '!server/**/*.d.ts',
    '!**/node_modules/**',
  ],
  coverageDirectory: 'coverage/server',
  setupFilesAfterEnv: ['<rootDir>/jest.server.setup.js'],
}
