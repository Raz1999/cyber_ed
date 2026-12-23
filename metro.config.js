const { getDefaultConfig } = require('expo/metro-config');
const path = require('path');

const config = getDefaultConfig(__dirname);

// zustand's package.json resolves `zustand/middleware` to its ESM file on web,
// which uses `import.meta.env` — a SyntaxError in Metro's non-module bundles.
// Force the CJS version on web; its API is identical.
config.resolver.resolveRequest = (context, moduleName, platform) => {
  if (platform === 'web' && moduleName === 'zustand/middleware') {
    return {
      type: 'sourceFile',
      filePath: path.resolve(__dirname, 'node_modules/zustand/middleware.js'),
    };
  }
  return context.resolveRequest(context, moduleName, platform);
};

module.exports = config;
