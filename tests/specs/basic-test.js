/**
 * Basic TestCafe tests demonstrating common patterns.
 *
 * These tests target the TestCafe example page and exercise
 * text input, clicks, keyboard actions, and assertions.
 */

import page from '../pages/example-page';

fixture`Basic TestCafe Examples`
  .page`https://devexpress.github.io/testcafe/example/`;

test('Type text into an input field', async (t) => {
  await t
    .typeText(page.nameInput, 'Peter Parker')
    .expect(page.nameInput.value)
    .eql('Peter Parker');
});

test('Click a checkbox and verify state', async (t) => {
  await t
    .click(page.triedTestCafeCheckbox)
    .expect(page.triedTestCafeCheckbox.checked)
    .ok();
});

test('Use keyboard shortcuts to edit text', async (t) => {
  await t
    .typeText(page.nameInput, 'Peter Parker')
    .click(page.nameInput, { caretPos: 5 })
    .pressKey('backspace')
    .expect(page.nameInput.value)
    .eql('Pete Parker');
});

test('Select an option from a dropdown', async (t) => {
  await t
    .click(page.interfaceSelect)
    .click(page.interfaceSelectOption.withText('Both'))
    .expect(page.interfaceSelect.value)
    .eql('Both');
});

test('Submit a form and verify results', async (t) => {
  await t
    .typeText(page.nameInput, 'Bruce Wayne')
    .click(page.macOSRadioButton)
    .click(page.triedTestCafeCheckbox)
    .click(page.submitButton)
    .expect(page.results.innerText)
    .contains('Bruce Wayne');
});
