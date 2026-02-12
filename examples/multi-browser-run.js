#!/usr/bin/env node
/**
 * Example: Multi-browser programmatic TestCafe execution.
 *
 * Demonstrates running the same test suite across multiple browsers
 * simultaneously, with JSON reporter output for CI integration.
 *
 * Usage:
 *   node examples/multi-browser-run.js
 */

const createTestCafe = require('testcafe');
const path = require('path');
const fs = require('fs');

async function main() {
  let testcafe = null;

  try {
    testcafe = await createTestCafe();

    const runner = testcafe.createRunner();

    // Ensure the reports directory exists
    const reportsDir = path.join(__dirname, '..', 'reports');
    if (!fs.existsSync(reportsDir)) {
      fs.mkdirSync(reportsDir, { recursive: true });
    }

    const reportPath = path.join(reportsDir, 'multi-browser-results.json');

    runner
      .src(['tests/specs/basic-test.js'])
      .browsers([
        'chrome:headless',
        'firefox:headless',
      ])
      .reporter('json', reportPath)
      .concurrency(1);

    console.log('Running tests across Chrome and Firefox...');

    const failedCount = await runner.run({
      selectorTimeout: 15000,
      assertionTimeout: 5000,
    });

    console.log(`\nResults written to: ${reportPath}`);

    if (failedCount === 0) {
      console.log('All browsers passed!');
    } else {
      console.log(`${failedCount} test(s) failed across browsers.`);
    }

    process.exitCode = failedCount > 0 ? 1 : 0;
  } catch (error) {
    console.error('Multi-browser run error:', error.message);
    process.exitCode = 1;
  } finally {
    if (testcafe) {
      await testcafe.close();
    }
  }
}

main();
