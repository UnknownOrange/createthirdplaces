import {PresentationComponent} from "/test/lib/places-js-min.js";
import {TestRunner} from "/test/lib/TestRunner.js";
export class MainComponent extends PresentationComponent {
  constructor(){
    super();

    const run = () => {
      TestRunner.runAllTests();
    };

    this.setClickEvents({
      run: run,
    });
  }

}
