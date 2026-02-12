/**
 * Utilities for handling and reporting test run results.
 *
 * @module utils/result-handler
 */

/**
 * Log a summary of the test run and exit with the appropriate code.
 *
 * @param {number} failedCount - Number of tests that failed.
 * @param {Object} [options] - Options.
 * @param {boolean} [options.exitProcess=true] - Whether to call process.exit().
 * @returns {number} The failedCount (useful when exitProcess is false).
 */
function handleResult(failedCount, options = {}) {
  const { exitProcess = true } = options;

  if (failedCount === 0) {
    console.log('\nAll tests passed.');
  } else {
    console.error(`\n${failedCount} test(s) failed.`);
  }

  if (exitProcess) {
    process.exit(failedCount > 0 ? 1 : 0);
  }

  return failedCount;
}

module.exports = { handleResult };
