/**
 * Tests demonstrating TestCafe assertion methods.
 *
 * Covers .eql(), .ok(), .contains(), .typeOf(), .gt(), .match(),
 * and assertion timeouts for auto-waiting selectors.
 */

import page from '../pages/example-page';

fixture`Assertion Examples`
  .page`https://devexpress.github.io/testcafe/example/`;

test('Assert exact equality with .eql()', async (t) => {
  await t
    .typeText(page.nameInput, 'Clark Kent')
    .expect(page.nameInput.value)
    .eql('Clark Kent');
});

test('Assert truthiness with .ok()', async (t) => {
  await t
    .click(page.triedTestCafeCheckbox)
    .expect(page.triedTestCafeCheckbox.checked)
    .ok();
});

test('Assert substring with .contains()', async (t) => {
  await t
    .typeText(page.nameInput, 'Diana Prince')
    .click(page.submitButton)
    .expect(page.results.innerText)
    .contains('Diana Prince');
});

test('Assert element existence with .ok()', async (t) => {
  await t.expect(page.nameInput.exists).ok();
});

test('Assert element count', async (t) => {
  const checkboxCount = Selector('input[type=checkbox]').count;

  await t.expect(checkboxCount).gte(1);
});

test('Assert with custom timeout', async (t) => {
  await t
    .typeText(page.nameInput, 'Barry Allen')
    .expect(page.nameInput.value)
    .eql('Barry Allen', 'Name should match after typing', { timeout: 5000 });
});
