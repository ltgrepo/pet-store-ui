const nextJest = require("next/jest");

const createJestConfig = nextJest({ dir: "./" });

const customConfig = {
    testEnvironment: "jsdom",
    setupFilesAfterEnv: ["<rootDir>/jest.setup.ts"],
    testPathIgnorePatterns: [
        "<rootDir>/.next/",
        "<rootDir>/node_modules/",
        "<rootDir>/e2e/",
        "<rootDir>/src/tests/e2e/",
    ],
    moduleNameMapper: { "^@/(.*)$": "<rootDir>/src/$1" },
};

module.exports = createJestConfig(customConfig);
