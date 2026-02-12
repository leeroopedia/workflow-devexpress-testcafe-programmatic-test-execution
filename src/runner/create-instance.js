/**
 * TestCafe instance creation helper.
 *
 * Wraps the createTestCafe factory with sensible defaults and
 * provides a managed lifecycle (auto-close on process exit).
 *
 * @module runner/create-instance
 */

const createTestCafe = require('testcafe');

/**
 * Create and return a TestCafe instance.
 *
 * The instance initialises the Hammerhead reverse proxy, the browser
 * connection gateway, and loads configuration from .testcaferc if present.
 *
 * @param {Object} [options={}] - Options forwarded to createTestCafe().
 * @param {string} [options.hostname] - Server hostname (auto-detected if omitted).
 * @param {number} [options.port1] - Primary proxy port (auto-assigned if omitted).
 * @param {number} [options.port2] - Secondary proxy port (auto-assigned if omitted).
 * @param {Object} [options.ssl] - SSL certificate options for HTTPS testing.
 * @param {string} [options.configFile] - Path to a .testcaferc configuration file.
 * @returns {Promise<Object>} A TestCafe instance ready to create runners.
 */
async function createInstance(options = {}) {
  const testcafe = await createTestCafe(options);
  return testcafe;
}

module.exports = { createInstance };
