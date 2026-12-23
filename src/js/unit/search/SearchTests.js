import {
  assertEquals,
  assertObjectHasFields,
  assertResult,
  assertTrue,
  TestRunner,
} from "/test/lib/TestRunner.js";

export class SearchTests {

  constructor() {}

  beforeEach() {
  }

  getName() {
    return "search-tests";
  }

  testFirst(){
    assertEquals(1,1);
  }

  testSecond(){
    assertEquals(1,2);
  }

}
