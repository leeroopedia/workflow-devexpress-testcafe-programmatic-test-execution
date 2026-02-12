# TestCafe Programmatic Test Execution

> Run TestCafe browser tests programmatically through the Node.js API with full control over instance creation, runner configuration, execution, and cleanup.

## Overview

### What is this?

This project demonstrates how to run [TestCafe](https://testcafe.io/) end-to-end browser tests from a Node.js script instead of the command line. It wraps the five-step TestCafe programmatic workflow — create instance, create runner, configure, execute, close — into a reusable runner module with CLI argument parsing, sensible defaults, and structured examples.

### Why use this?

The TestCafe CLI covers common use cases, but programmatic execution unlocks capabilities the CLI cannot provide:

- **Custom orchestration** — integrate test execution into build tools, CI scripts, or larger Node.js applications
- **Dynamic configuration** — compute browsers, sources, or filters at runtime based on environment or API calls
- **Result processing** — programmatically inspect the failed test count and feed it into dashboards, notifications, or retry logic
- **Multiple sequential runs** — execute different test suites in a single process without spawning subprocesses

### When to use this?

Use this workflow when you need to embed TestCafe into a custom Node.js process, when the CLI flags are insufficient, or when you need programmatic access to the test run lifecycle (creation, configuration, execution, teardown).

**Example use cases:**

- Running tests inside a custom build pipeline script
- Dynamically selecting browsers based on the CI environment
- Processing test results to generate custom reports or trigger alerts
- Orchestrating multiple test runs with different configurations in sequence

---

## Quick Start

### Prerequisites

- Node.js 16+
- A Chromium-based browser or Firefox installed (for headed mode), or use headless mode

### Installation

```bash
git clone https://github.com/leeroopedia/workflow-devexpress-testcafe-programmatic-test-execution.git
cd workflow-devexpress-testcafe-programmatic-test-execution
npm install
```

### Basic Usage

```bash
# Run all tests in headless Chrome (default)
node scripts/run-tests.js

# Run with a specific browser
node scripts/run-tests.js --browsers chrome:headless

# Run across two browsers
node scripts/run-tests.js --browsers chrome:headless,firefox:headless

# Run with 3 concurrent browser instances
node scripts/run-tests.js --browsers chrome:headless --concurrency 3

# See all options
node scripts/run-tests.js --help
```

---

## Project Structure

```
workflow-devexpress-testcafe-programmatic-test-execution/
├── README.md
├── package.json
├── .gitignore
├── scripts/
│   └── run-tests.js            # CLI entry point with argument parsing
├── src/
│   ├── runner/
│   │   ├── run-tests.js        # Core 5-step programmatic runner
│   │   ├── create-instance.js  # TestCafe instance creation helper
│   │   └── configure-runner.js # Runner configuration builder
│   ├── config/
│   │   ├── defaults.js         # Default configuration values
│   │   └── parse-args.js       # CLI argument parser
│   └── utils/
│       └── result-handler.js   # Test result summary and exit handling
├── tests/
│   ├── pages/
│   │   └── example-page.js     # Page Object Model for the demo page
│   └── specs/
│       ├── basic-test.js       # Basic tests (typing, clicking, forms)
│       └── assertion-test.js   # Assertion method examples
└── examples/
    ├── basic-run.js            # Minimal 5-step example
    ├── advanced-run.js         # Full configuration example
    └── multi-browser-run.js    # Multi-browser with JSON reporter
```

**Why this structure?**

The project is organized around the testing workflow domain: `src/runner/` contains the core execution logic (mirroring TestCafe's own Runner architecture), `src/config/` handles configuration and argument parsing, `tests/` follows the Page Object Model pattern with `pages/` for selectors and `specs/` for test files, and `examples/` provides self-contained scripts that demonstrate increasing levels of complexity.

---

## Configuration

### CLI Flags

| Flag | Description | Default |
|------|-------------|---------|
| `--sources <globs>` | Test file globs, comma-separated | `tests/**/*.js,tests/**/*.ts` |
| `--browsers <names>` | Browser aliases, comma-separated | `chrome:headless` |
| `--reporter <name>` | Reporter: `spec`, `json`, `xunit`, `list`, `minimal` | `spec` |
| `--reporter-output <path>` | File path for reporter output | stdout |
| `--concurrency <n>` | Parallel browser instances | `1` |
| `--speed <n>` | Execution speed (0.01–1) | `1` |
| `--selector-timeout <ms>` | Selector resolution timeout | `10000` |
| `--assertion-timeout <ms>` | Assertion retry timeout | `3000` |
| `--page-load-timeout <ms>` | Page load timeout | `3000` |
| `--stop-on-first-fail` | Stop on first failure | `false` |
| `--skip-js-errors` | Ignore page JS errors | `false` |
| `--screenshots-path <path>` | Screenshot directory | none |
| `--screenshots-on-fails` | Screenshots on failure only | `false` |
| `--video-path <path>` | Video recording directory | none |
| `--filter-fixture <name>` | Run tests in matching fixture | all |
| `--filter-test <name>` | Run test with matching name | all |
| `--app <command>` | Start tested app before running | none |
| `--app-init-delay <ms>` | Wait after starting app | `0` |

### Programmatic API

```javascript
const { runTests } = require('./src/runner/run-tests');

const failedCount = await runTests({
  sources: ['tests/**/*.js'],
  browsers: ['chrome:headless'],
  reporter: 'spec',
  concurrency: 2,
  screenshots: {
    path: 'screenshots/',
    takeOnFails: true,
    fullPage: true,
  },
  runOptions: {
    speed: 1,
    selectorTimeout: 15000,
    assertionTimeout: 5000,
    stopOnFirstFail: false,
  },
  createOptions: {
    hostname: 'localhost',
    port1: 1337,
  },
});
```

---

## Detailed Usage

### The Five-Step Workflow

Every programmatic TestCafe run follows the same lifecycle:

#### 1. Create TestCafe Instance

```javascript
const createTestCafe = require('testcafe');
const testcafe = await createTestCafe({ hostname: 'localhost' });
```

This initializes the Hammerhead reverse proxy, browser connection gateway, and loads any `.testcaferc` config file. Ports are auto-assigned if not specified.

#### 2. Create a Runner

```javascript
const runner = testcafe.createRunner();
```

Each Runner represents one test run configuration. You can create multiple runners from the same TestCafe instance for sequential runs.

#### 3. Configure the Runner

```javascript
runner
  .src(['tests/**/*.js'])
  .browsers(['chrome:headless', 'firefox:headless'])
  .reporter('spec')
  .concurrency(2)
  .screenshots({ path: 'screenshots/', takeOnFails: true })
  .filter((testName, fixtureName) => fixtureName.includes('Login'));
```

All methods return the runner for chaining. Configuration file values are used as defaults; API calls override them.

#### 4. Execute the Test Run

```javascript
const failedCount = await runner.run({
  selectorTimeout: 15000,
  assertionTimeout: 5000,
  speed: 1,
  stopOnFirstFail: false,
});
```

Returns a promise resolving to the number of failed tests (0 = all passed).

#### 5. Close the TestCafe Instance

```javascript
await testcafe.close();
```

Always call this in a `finally` block to release network ports and browser connections.

### Screenshots and Video

```bash
# Capture screenshots on failure
node scripts/run-tests.js --browsers chrome:headless --screenshots-path ./screenshots --screenshots-on-fails

# Record video of every test
node scripts/run-tests.js --browsers chrome:headless --video-path ./videos
```

### Test Filtering

```bash
# Run only tests in a specific fixture
node scripts/run-tests.js --browsers chrome:headless --filter-fixture "Basic TestCafe Examples"

# Run a specific test by name
node scripts/run-tests.js --browsers chrome:headless --filter-test "Submit a form and verify results"
```

### CI Integration

```bash
# JSON output for CI parsing
node scripts/run-tests.js --browsers chrome:headless --reporter json --reporter-output reports/results.json

# xUnit for JUnit-compatible CI systems
node scripts/run-tests.js --browsers chrome:headless --reporter xunit --reporter-output reports/results.xml

# Fail fast in CI
node scripts/run-tests.js --browsers chrome:headless --stop-on-first-fail
```

---

## References

- [TestCafe Documentation](https://testcafe.io/documentation/402632/reference)
- [TestCafe Runner API](https://testcafe.io/documentation/402655/reference/testcafe-api/runner)
- [TestCafe Programming Interface](https://testcafe.io/documentation/402632/reference/testcafe-api/createtestcafe)
- [TestCafe Source Repository](https://github.com/DevExpress/testcafe)

---

## License

MIT
