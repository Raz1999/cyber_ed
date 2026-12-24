/** @type {import('jest').Config} */
module.exports = {
  preset: 'jest-expo',
  testMatch: ['<rootDir>/__tests__/**/*.test.{ts,tsx}'],
  setupFiles: ['<rootDir>/jest.setup.js'],
  setupFilesAfterEnv: ['react-native-gesture-handler/jestSetup'],
  transformIgnorePatterns: [
    'node_modules/(?!((jest-)?react-native|@react-native(-community)?)|expo(nent)?|@expo(nent)?/.*|@expo-google-fonts/.*|react-navigation|@react-navigation/.*|zustand)',
  ],
  moduleNameMapper: {
    // Prevent lazy-loaded Expo winter globals from being required outside Jest scope
    'expo/src/winter/ImportMetaRegistry': '<rootDir>/__mocks__/expo-import-meta-registry.js',
    'expo/src/winter$': '<rootDir>/__mocks__/expo-winter.js',
  },
};
