import {
  assertEquals,
  assertObjectHasFields,
  assertResult,
  assertTrue,
  TestRunner,
} from "/test/lib/TestRunner.js";

import {PathInterestRepository} from "/city/data/state/PathInterestRepository.js"
export class PathInterestRepositoryTests{

  #pathInterestRepository

  constructor() {
		this.#pathInterestRepository = new PathInterestRepository();
	}

  beforeEach() {
  }

  getName() {
    return "path-interest-tests";
  }

	testPathInterest_validValue(){
    const data = [
      {
        canMove:true,
        xPos:100,
        yPos:100
      },
      {
        canMove: true,
        xPos:100,
        yPos: 100
      }
    ]

    this.#pathInterestRepository.update(data);

    const interest = this.#pathInterestRepository.getInterestLevel({xPos:30,yPos:30});
    assertTrue(interest>0,`Invalid value ${interest} for path interest`);
	}
}
