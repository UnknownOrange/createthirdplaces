import {
  assertEquals,
  assertObjectHasFields,
  assertResult,
  assertTrue,
  TestRunner,
} from "/test/lib/TestRunner.js";

import {PathInterestRepository} from "../data/state/PathInterestRepository.js"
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

	}
}
