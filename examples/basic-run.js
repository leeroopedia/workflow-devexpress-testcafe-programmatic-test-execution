#!/usr/bin/env node
/**
 * Example: Basic programmatic TestCafe execution.
 *
 * Demonstrates the minimal five-step workflow:
 *   1. createTestCafe()   — create the instance
 *   2. createRunner()     — obtain a runner
 *   3. .src().browsers()  — configure it
 *   4. runner.run()       — execute tests
 *   5. testcafe.close()   — clean up
 *
 * Usage:
 *   node examples/basic-run.js
 */

const createTestCafe = require('testcafe');

async function main() {
  let testcafe = null;

  try {
    // Step 1: Create TestCafe instance
    testcafe = await createTestCafe();

    // Step 2: Create a Runner
    const runner = testcafe.createRunner();

    // Step 3: Configure the Runner
    runner
      .src(['tests/specs/basic-test.js'])
      .browsers(['chrome:headless'])
      .reporter('spec');

    // Step 4: Execute the test run
    const failedCount = await runner.run();

    if (failedCount === 0) {
      console.log('All tests passed!');
    } else {
      console.log(`${failedCount} test(s) failed.`);
    }
  } catch (error) {
    console.error('Error:', error.message);
  } finally {
    // Step 5: Close the TestCafe instance
    if (testcafe) {
      await testcafe.close();
    }
  }
}

main();
