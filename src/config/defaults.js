/**
 * Default configuration values for programmatic test execution.
 *
 * These defaults mirror the standard TestCafe defaults and can be
 * overridden via CLI arguments, environment variables, or config files.
 *
 * @module config/defaults
 */

const defaults = {
  /** Default test file sources (glob patterns). */
  sources: ['tests/**/*.js', 'tests/**/*.ts'],

  /** Default browser to run tests in. */
  browsers: ['chrome:headless'],

  /** Default reporter name. */
  reporter: 'spec',

  /** Number of concurrent browser instances. */
  concurrency: 1,

  /** Execution speed (0.01 to 1, where 1 is maximum speed). */
  speed: 1,

  /** Timeout (ms) for element selectors to resolve. */
  selectorTimeout: 10000,

  /** Timeout (ms) for assertions to pass with auto-retry. */
  assertionTimeout: 3000,

  /** Timeout (ms) for page loads. */
  pageLoadTimeout: 3000,

  /** Stop the entire run on the first test failure. */
  stopOnFirstFail: false,

  /** Skip JavaScript errors on the tested page. */
  skipJsErrors: false,

  /** Skip unhandled promise rejections and uncaught exceptions. */
  skipUncaughtErrors: false,

  /** Quarantine mode for flaky tests. */
  quarantineMode: false,
};

module.exports = defaults;
