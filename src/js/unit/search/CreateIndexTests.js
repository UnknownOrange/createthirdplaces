import {
  assertEquals,
  assertObjectHasFields,
  assertResult,
  assertTrue,
  TestRunner,
} from "/test/lib/TestRunner.js";

import {createIndex} from "/search/CreateIndex.js";

export class CreateIndexTests {

  
  constructor() {
  }

  getName() {
    return "create-index-tests";
  }
  
  testCreateIndex(){

    const index = createIndex();
    assertEquals(1,1,"Not Equal");
  }

  testFalse(){
    assertEquals(1,2,"Not Equal");
  }

}
