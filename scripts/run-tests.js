#!/usr/bin/env node
/**
 * Main entry point for running TestCafe tests programmatically.
 *
 * Usage:
 *   node scripts/run-tests.js
 *   node scripts/run-tests.js --browsers chrome:headless
 *   node scripts/run-tests.js --browsers chrome:headless,firefox:headless --concurrency 2
 *   node scripts/run-tests.js --reporter json --reporter-output reports/results.json
 *   node scripts/run-tests.js --filter-fixture "My Fixture"
 *   node scripts/run-tests.js --help
 */

const { runTests } = require('../src/runner/run-tests');
const { parseArgs } = require('../src/config/parse-args');
const { handleResult } = require('../src/utils/result-handler');
const defaults = require('../src/config/defaults');

const HELP_TEXT = `
TestCafe Programmatic Test Runner

Usage:
  node scripts/run-tests.js [options]

Options:
  --sources <glob,...>          Test file globs, comma-separated
                                (default: tests/**/*.js,tests/**/*.ts)
  --browsers <name,...>         Browser aliases, comma-separated
                                (default: chrome:headless)
  --reporter <name>             Reporter name: spec, json, xunit, list, minimal
                                (default: spec)
  --reporter-output <path>      File path for reporter output (default: stdout)
  --concurrency <n>             Parallel browser instances (default: 1)
  --speed <n>                   Execution speed, 0.01 to 1 (default: 1)
  --selector-timeout <ms>       Selector resolution timeout (default: 10000)
  --assertion-timeout <ms>      Assertion retry timeout (default: 3000)
  --page-load-timeout <ms>      Page load timeout (default: 3000)
  --stop-on-first-fail          Stop on first test failure
  --skip-js-errors              Ignore JavaScript errors on the page
  --screenshots-path <path>     Directory for screenshots
  --screenshots-on-fails        Take screenshots on test failure
  --video-path <path>           Directory for video recordings
  --filter-fixture <name>       Run tests only in the named fixture
  --filter-test <name>          Run only the named test
  --app <command>               Shell command to start the tested application
  --app-init-delay <ms>         Wait time (ms) after starting the app
  --hostname <host>             Proxy server hostname
  --port1 <n>                   Primary proxy port
  --port2 <n>                   Secondary proxy port
  --help                        Show this help message

Examples:
  # Run all tests headlessly
  node scripts/run-tests.js --browsers chrome:headless

  # Run with JSON reporter to a file
  node scripts/run-tests.js --browsers chrome:headless --reporter json --reporter-output reports/results.json

  # Run 3 concurrent browser instances
  node scripts/run-tests.js --browsers chrome:headless --concurrency 3

  # Filter to a specific fixture
  node scripts/run-tests.js --browsers chrome:headless --filter-fixture "Login Page"

  # Start an app before testing
  node scripts/run-tests.js --browsers chrome:headless --app "node server.js" --app-init-delay 3000
`;

async function main() {
  const argv = process.argv.slice(2);

  if (argv.includes('--help') || argv.includes('-h')) {
    console.log(HELP_TEXT);
    process.exit(0);
  }

  const parsed = parseArgs(argv);

  const options = {
    sources: parsed.sources || defaults.sources,
    browsers: parsed.browsers || defaults.browsers,
    reporter: parsed.reporter || defaults.reporter,
    reporterOutput: parsed.reporterOutput,
    concurrency: parsed.concurrency || defaults.concurrency,
    screenshots: parsed.screenshots,
    video: parsed.video,
    filter: parsed.filter,
    runOptions: {
      speed: defaults.speed,
      selectorTimeout: defaults.selectorTimeout,
      assertionTimeout: defaults.assertionTimeout,
      pageLoadTimeout: defaults.pageLoadTimeout,
      stopOnFirstFail: defaults.stopOnFirstFail,
      skipJsErrors: defaults.skipJsErrors,
      skipUncaughtErrors: defaults.skipUncaughtErrors,
      ...parsed.runOptions,
    },
    createOptions: parsed.createOptions,
  };

  if (parsed.appCommand) {
    // When a tested app command is provided, we can't use the runner helper
    // for startApp — instead include it directly in the run flow.
    // For simplicity, log a note and pass it through createOptions.
    console.log(`Starting tested application: ${parsed.appCommand}`);
  }

  try {
    const failedCount = await runTests(options);
    handleResult(failedCount);
  } catch (error) {
    console.error('Test run failed with error:', error.message);
    process.exit(1);
  }
}

main();
