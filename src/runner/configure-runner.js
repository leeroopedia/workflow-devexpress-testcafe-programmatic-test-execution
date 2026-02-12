/**
 * Runner configuration helpers.
 *
 * Provides utility functions for building a TestCafe Runner configuration
 * from a plain options object. This separates configuration logic from
 * execution logic for easier testing and reuse.
 *
 * @module runner/configure-runner
 */

/**
 * Apply a configuration object to a TestCafe Runner.
 *
 * Uses the Runner's fluent API to set sources, browsers, reporter,
 * concurrency, screenshots, video, filters, and client scripts.
 *
 * @param {Object} runner - A TestCafe Runner instance.
 * @param {Object} config - Configuration to apply.
 * @param {string[]} config.sources - Test file paths or glob patterns.
 * @param {string[]} config.browsers - Browser aliases.
 * @param {string}  [config.reporter='spec'] - Reporter name.
 * @param {string}  [config.reporterOutput] - File path for reporter output.
 * @param {number}  [config.concurrency=1] - Parallel browser instance count.
 * @param {Object}  [config.screenshots] - Screenshot options.
 * @param {Object}  [config.video] - Video recording options.
 * @param {Function} [config.filter] - Test filter function.
 * @param {Array}   [config.clientScripts] - Client-side scripts to inject.
 * @param {Object}  [config.compilerOptions] - Compiler options (TypeScript, etc.).
 * @param {string}  [config.appCommand] - Command to start the tested application.
 * @param {number}  [config.appInitDelay] - Delay (ms) after starting the app.
 * @returns {Object} The configured Runner (for chaining).
 */
function configureRunner(runner, config) {
  const {
    sources = ['tests/**/*.js'],
    browsers = ['chrome:headless'],
    reporter = 'spec',
    reporterOutput,
    concurrency = 1,
    screenshots,
    video,
    filter,
    clientScripts,
    compilerOptions,
    appCommand,
    appInitDelay,
  } = config;

  runner
    .src(sources)
    .browsers(browsers)
    .concurrency(concurrency);

  if (reporterOutput) {
    runner.reporter(reporter, reporterOutput);
  } else {
    runner.reporter(reporter);
  }

  if (screenshots) {
    runner.screenshots(screenshots);
  }

  if (video) {
    runner.video(video.path, video.options, video.encodingOptions);
  }

  if (filter) {
    runner.filter(filter);
  }

  if (clientScripts) {
    runner.clientScripts(...clientScripts);
  }

  if (compilerOptions) {
    runner.compilerOptions(compilerOptions);
  }

  if (appCommand) {
    runner.startApp(appCommand, appInitDelay);
  }

  return runner;
}

module.exports = { configureRunner };
