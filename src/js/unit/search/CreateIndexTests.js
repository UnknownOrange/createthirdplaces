import {
  assertEquals,
  assertObjectHasFields,
  assertResult,
  assertTrue,
  TestRunner,
} from "../../test/lib/Test.js";

import {createIndex} from "../../search/CreateIndex.js";

export class CreateIndexTests {

  
  constructor() {
  }

  getName() {
    return "create-index-tests";
  }
  
 async testCreateIndex(){
  
    const index = await createIndex(); 

    console.log("Checking");
    assertTrue(index.size>0,"Index is missing data");
   
    let invalidWord = false;
    index.forEach((value,key)=>{
      for(let i=0;i<value.length;i++){
        if(value[i].length === 0){
          console.error("Empty word");
          invalidWord = true;
        }
      }
    });

    console.log("Done");
    assertTrue(invalidWord,"Invalid word found");
  }

  testFalse(){
    assertEquals(1,2,"Not Equal");
  }

}
