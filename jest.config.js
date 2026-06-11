const nextJest = require("next/jest");

const createJestConfig = nextJest({ dir: "./" });

/** @type {import('jest').Config} */
const customJestConfig = {
  testEnvironment: "jsdom",
  moduleNameMapper: {
    "^@/(.*)$": "<rootDir>/src/$1",
    "\\.(css)$": "<rootDir>/__mocks__/styleMock.js",
  },
  testMatch: ["<rootDir>/__tests__/**/*.test.{js,jsx}"],
};

module.exports = createJestConfig(customJestConfig);
