'use strict';

// Create React App 5 is no longer maintained. These small, version-checked
// compatibility patches keep its development server working without Node and
// webpack-dev-server deprecation warnings until the project is migrated.
const fs = require('fs');
const path = require('path');

const projectRoot = path.resolve(__dirname, '..');

function updateFile(relativePath, transform) {
  const filePath = path.join(projectRoot, relativePath);
  let source;

  try {
    source = fs.readFileSync(filePath, 'utf8');
  } catch (error) {
    if (error.code === 'ENOENT') {
      throw new Error(`Cannot find ${relativePath}. Install dependencies before running this script.`);
    }
    throw error;
  }

  const updatedSource = transform(source);
  if (updatedSource !== source) {
    fs.writeFileSync(filePath, updatedSource);
    console.log(`[cra-compat] Patched ${relativePath}.`);
  }
}

function updateRequiredFilesCheck(source) {
  const oldCode = 'fs.accessSync(filePath, fs.F_OK);';
  const newCode = 'fs.accessSync(filePath, fs.constants.F_OK);';

  if (source.includes(newCode)) {
    return source;
  }
  if (!source.includes(oldCode)) {
    throw new Error('react-dev-utils has an unexpected checkRequiredFiles implementation.');
  }

  return source.replace(oldCode, newCode);
}

function updateDevServerConfig(source) {
  const eol = source.includes('\r\n') ? '\r\n' : '\n';
  const oldHooks = [
    '    onBeforeSetupMiddleware(devServer) {',
    '      // Keep `evalSourceMapMiddleware`',
    '      // middlewares before `redirectServedPath` otherwise will not have any effect',
    '      // This lets us fetch source contents from webpack for the error overlay',
    '      devServer.app.use(evalSourceMapMiddleware(devServer));',
    '',
    '      if (fs.existsSync(paths.proxySetup)) {',
    '        // This registers user provided middleware for proxy reasons',
    '        require(paths.proxySetup)(devServer.app);',
    '      }',
    '    },',
    '    onAfterSetupMiddleware(devServer) {',
    '      // Redirect to `PUBLIC_URL` or `homepage` from `package.json` if url not match',
    '      devServer.app.use(redirectServedPath(paths.publicUrlOrPath));',
    '',
    "      // This service worker file is effectively a 'no-op' that will reset any",
    '      // previous service worker registered for the same host:port combination.',
    '      // We do this in development to avoid hitting the production cache if',
    '      // it used the same host and port.',
    '      // https://github.com/facebook/create-react-app/issues/2272#issuecomment-302832432',
    '      devServer.app.use(noopServiceWorkerMiddleware(paths.publicUrlOrPath));',
    '    },',
  ].join(eol);
  const newHook = [
    '    setupMiddlewares(middlewares, devServer) {',
    '      if (!devServer) {',
    "        throw new Error('webpack-dev-server is not defined');",
    '      }',
    '',
    '      // Keep source-map handling ahead of webpack-dev-server defaults.',
    '      middlewares.unshift({',
    "        name: 'eval-source-map-middleware',",
    '        middleware: evalSourceMapMiddleware(devServer),',
    '      });',
    '',
    '      if (fs.existsSync(paths.proxySetup)) {',
    '        // This registers user provided middleware for proxy reasons.',
    '        require(paths.proxySetup)(devServer.app);',
    '      }',
    '',
    '      // Keep these handlers after webpack-dev-server defaults, matching CRA 5.',
    '      middlewares.push(',
    '        {',
    "          name: 'redirect-served-path',",
    '          middleware: redirectServedPath(paths.publicUrlOrPath),',
    '        },',
    '        {',
    "          name: 'noop-service-worker-middleware',",
    '          middleware: noopServiceWorkerMiddleware(paths.publicUrlOrPath),',
    '        }',
    '      );',
    '',
    '      return middlewares;',
    '    },',
  ].join(eol);

  if (source.includes(newHook)) {
    return source;
  }
  if (!source.includes(oldHooks)) {
    throw new Error('react-scripts has an unexpected webpack-dev-server configuration.');
  }

  return source.replace(oldHooks, newHook);
}

updateFile('node_modules/react-dev-utils/checkRequiredFiles.js', updateRequiredFilesCheck);
updateFile('node_modules/react-scripts/config/webpackDevServer.config.js', updateDevServerConfig);
