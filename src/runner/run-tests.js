/**
 * Core programmatic test runner for TestCafe.
 *
 * Encapsulates the five-step workflow:
 *   1. Create a TestCafe instance via createTestCafe()
 *   2. Create a Runner from the instance
 *   3. Configure the Runner (sources, browsers, reporters, etc.)
 *   4. Execute the test run with runner.run()
 *   5. Close the TestCafe instance
 *
 * @module runner/run-tests
 */

const createTestCafe = require('testcafe');

/**
 * Run TestCafe tests programmatically.
 *
 * @param {Object} options - Run configuration.
 * @param {string[]} options.sources - Glob patterns or file paths pointing to test files.
 * @param {string[]} options.browsers - Browser aliases (e.g. ['chrome:headless', 'firefox']).
 * @param {string}  [options.reporter='spec'] - Reporter name ('spec', 'json', 'xunit', etc.).
 * @param {string}  [options.reporterOutput] - File path for reporter output (stdout if omitted).
 * @param {number}  [options.concurrency=1] - Number of browser instances to run in parallel.
 * @param {Object}  [options.screenshots] - Screenshot options ({ path, takeOnFails, fullPage }).
 * @param {Object}  [options.video] - Video recording options ({ path, options, encodingOptions }).
 * @param {Function} [options.filter] - Test filter predicate (testName, fixtureName, fixturePath, testMeta, fixtureMeta) => boolean.
 * @param {Object}  [options.runOptions] - Options passed directly to runner.run() (speed, selectorTimeout, etc.).
 * @param {Object}  [options.createOptions] - Options passed to createTestCafe() (hostname, port1, ssl, etc.).
 * @returns {Promise<number>} Number of failed tests (0 means all passed).
 */
async function runTests(options) {
  const {
    sources = ['tests/**/*.js', 'tests/**/*.ts'],
    browsers = ['chrome:headless'],
    reporter = 'spec',
    reporterOutput,
    concurrency = 1,
    screenshots,
    video,
    filter,
    runOptions = {},
    createOptions = {},
  } = options;

  let testcafe = null;

  try {
    // Step 1: Create TestCafe instance
    testcafe = await createTestCafe(createOptions);

    // Step 2: Create a Runner
    const runner = testcafe.createRunner();

    // Step 3: Configure the Runner
    runner
      .src(sources)
      .browsers(browsers)
      .concurrency(concurrency);

    // Configure reporter (with optional output file)
    if (reporterOutput) {
      runner.reporter(reporter, reporterOutput);
    } else {
      runner.reporter(reporter);
    }

    // Configure screenshots if provided
    if (screenshots) {
      runner.screenshots(screenshots);
    }

    // Configure video recording if provided
    if (video) {
      runner.video(video.path, video.options, video.encodingOptions);
    }

    // Configure test filter if provided
    if (filter) {
      runner.filter(filter);
    }

    // Step 4: Execute the test run
    const failedCount = await runner.run(runOptions);

    return failedCount;
  } finally {
    // Step 5: Close the TestCafe instance
    if (testcafe) {
      await testcafe.close();
    }
  }
}

module.exports = { runTests };
