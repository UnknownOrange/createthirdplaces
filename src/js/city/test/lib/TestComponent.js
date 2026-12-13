import { PresentationComponent } from "./places-js-min.js";
import { TestRunner } from "./TestRunner.js";
export class TestComponent extends PresentationComponent {
  constructor() {
    super();

    const runTest = (data) => {
      TestRunner.runSingleTest({
        runnerName: this.getAttribute("data-store"),
        testId: data.componentId,
      });
    };

    this.setClickEvents({
      runTest: runTest,
    });
  }
}
