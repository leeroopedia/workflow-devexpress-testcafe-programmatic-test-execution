/**
 * CLI argument parser for the programmatic test runner.
 *
 * Converts command-line flags into the options object consumed
 * by the core runTests() function.
 *
 * @module config/parse-args
 */

/**
 * Parse process.argv into a structured options object.
 *
 * Supported flags:
 *   --sources <glob,...>       Test file globs (comma-separated)
 *   --browsers <name,...>      Browser aliases (comma-separated)
 *   --reporter <name>          Reporter name (spec, json, xunit, etc.)
 *   --reporter-output <path>   Output file for the reporter
 *   --concurrency <n>          Parallel browser instances
 *   --speed <n>                Execution speed (0.01–1)
 *   --selector-timeout <ms>    Selector wait timeout
 *   --assertion-timeout <ms>   Assertion retry timeout
 *   --page-load-timeout <ms>   Page load timeout
 *   --stop-on-first-fail       Stop on first failure
 *   --skip-js-errors           Ignore page JS errors
 *   --screenshots-path <path>  Screenshot directory
 *   --screenshots-on-fails     Take screenshots on failure
 *   --video-path <path>        Video recording directory
 *   --filter-fixture <name>    Run only tests in matching fixtures
 *   --filter-test <name>       Run only tests with matching name
 *   --app <command>            Command to start the tested application
 *   --app-init-delay <ms>      Delay after starting the app
 *   --hostname <host>          Proxy server hostname
 *   --port1 <n>                Primary proxy port
 *   --port2 <n>                Secondary proxy port
 *
 * @param {string[]} argv - Typically process.argv.slice(2).
 * @returns {Object} Parsed options for runTests().
 */
function parseArgs(argv) {
  const options = {
    sources: undefined,
    browsers: undefined,
    reporter: undefined,
    reporterOutput: undefined,
    concurrency: undefined,
    runOptions: {},
    createOptions: {},
    screenshots: undefined,
    video: undefined,
    filter: undefined,
    appCommand: undefined,
    appInitDelay: undefined,
  };

  for (let i = 0; i < argv.length; i++) {
    const arg = argv[i];
    const next = argv[i + 1];

    switch (arg) {
      case '--sources':
        options.sources = next.split(',');
        i++;
        break;
      case '--browsers':
        options.browsers = next.split(',');
        i++;
        break;
      case '--reporter':
        options.reporter = next;
        i++;
        break;
      case '--reporter-output':
        options.reporterOutput = next;
        i++;
        break;
      case '--concurrency':
        options.concurrency = parseInt(next, 10);
        i++;
        break;
      case '--speed':
        options.runOptions.speed = parseFloat(next);
        i++;
        break;
      case '--selector-timeout':
        options.runOptions.selectorTimeout = parseInt(next, 10);
        i++;
        break;
      case '--assertion-timeout':
        options.runOptions.assertionTimeout = parseInt(next, 10);
        i++;
        break;
      case '--page-load-timeout':
        options.runOptions.pageLoadTimeout = parseInt(next, 10);
        i++;
        break;
      case '--stop-on-first-fail':
        options.runOptions.stopOnFirstFail = true;
        break;
      case '--skip-js-errors':
        options.runOptions.skipJsErrors = true;
        break;
      case '--screenshots-path':
        options.screenshots = options.screenshots || {};
        options.screenshots.path = next;
        i++;
        break;
      case '--screenshots-on-fails':
        options.screenshots = options.screenshots || {};
        options.screenshots.takeOnFails = true;
        break;
      case '--video-path':
        options.video = { path: next };
        i++;
        break;
      case '--filter-fixture': {
        const fixtureName = next;
        options.filter = (_testName, fName) => fName === fixtureName;
        i++;
        break;
      }
      case '--filter-test': {
        const testName = next;
        options.filter = (tName) => tName === testName;
        i++;
        break;
      }
      case '--app':
        options.appCommand = next;
        i++;
        break;
      case '--app-init-delay':
        options.appInitDelay = parseInt(next, 10);
        i++;
        break;
      case '--hostname':
        options.createOptions.hostname = next;
        i++;
        break;
      case '--port1':
        options.createOptions.port1 = parseInt(next, 10);
        i++;
        break;
      case '--port2':
        options.createOptions.port2 = parseInt(next, 10);
        i++;
        break;
      default:
        // Ignore unknown flags
        break;
    }
  }

  return options;
}

module.exports = { parseArgs };
