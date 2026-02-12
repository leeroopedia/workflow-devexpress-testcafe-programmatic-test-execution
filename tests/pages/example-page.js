/**
 * Page Object Model for the TestCafe example page.
 *
 * Encapsulates element selectors for https://devexpress.github.io/testcafe/example/
 * so that tests remain readable and maintainable.
 *
 * @module pages/example-page
 */

import { Selector } from 'testcafe';

const label = Selector('label');

class Feature {
  constructor(text) {
    this.label = label.withText(text);
    this.checkbox = this.label.find('input[type=checkbox]');
  }
}

class ExamplePage {
  constructor() {
    this.nameInput = Selector('#developer-name');
    this.triedTestCafeCheckbox = Selector('#tried-test-cafe');
    this.populateButton = Selector('#populate');
    this.submitButton = Selector('#submit-button');
    this.results = Selector('.result-content');
    this.macOSRadioButton = Selector('input[type=radio][value=MacOS]');
    this.commentsTextArea = Selector('#comments');

    this.featureList = [
      new Feature('Support for testing on remote devices'),
      new Feature('Re-using existing JavaScript code for testing'),
      new Feature('Easy embedding into a Continuous integration system'),
    ];

    this.slider = {
      handle: Selector('.ui-slider-handle'),
      tick: Selector('.slider-value'),
    };

    this.interfaceSelect = Selector('#preferred-interface');
    this.interfaceSelectOption = this.interfaceSelect.find('option');
  }
}

export default new ExamplePage();
