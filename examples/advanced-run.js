#!/usr/bin/env node
/**
 * Example: Advanced programmatic TestCafe execution.
 *
 * Demonstrates the full range of runner configuration options
 * including concurrency, screenshots, video, custom timeouts,
 * test filtering, and programmatic result processing.
 *
 * Usage:
 *   node examples/advanced-run.js
 */

const createTestCafe = require('testcafe');

async function main() {
  let testcafe = null;

  try {
    // Create TestCafe with explicit server options
    testcafe = await createTestCafe({
      hostname: 'localhost',
      port1: 1337,
      port2: 1338,
    });

    const runner = testcafe.createRunner();

    // Full configuration using the fluent API
    runner
      .src(['tests/**/*.js'])
      .browsers(['chrome:headless'])
      .reporter('spec')
      .concurrency(2)
      .screenshots({
        path: 'screenshots/',
        takeOnFails: true,
        pathPattern: '${DATE}_${TIME}/${FIXTURE}/${TEST}/${BROWSER}.png',
        fullPage: true,
      })
      .filter((testName, fixtureName) => {
        // Only run tests from the "Basic" fixture
        return fixtureName.includes('Basic');
      });

    // Execute with custom run options
    const failedCount = await runner.run({
      speed: 1,
      selectorTimeout: 15000,
      assertionTimeout: 5000,
      pageLoadTimeout: 5000,
      stopOnFirstFail: false,
      skipJsErrors: false,
    });

    // Programmatic result processing
    console.log('\n--- Test Run Summary ---');
    if (failedCount === 0) {
      console.log('Result: ALL PASSED');
    } else {
      console.log(`Result: ${failedCount} FAILED`);
    }
    console.log('------------------------');

    process.exitCode = failedCount > 0 ? 1 : 0;
  } catch (error) {
    console.error('Test run error:', error.message);
    process.exitCode = 1;
  } finally {
    if (testcafe) {
      await testcafe.close();
    }
  }
}

main();
