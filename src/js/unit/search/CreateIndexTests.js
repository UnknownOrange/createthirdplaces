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

    console.log(index);
    assertTrue(index.size>0,"Index is missing data");
   
    let invalidWord = false;
    let wordCount = 0;
    
    index.forEach((value,key)=>{
     
      const wordData = value.words;
      wordCount += wordData.length;
      for(let i=0;i<wordData.length;i++){

        if(wordData[i].length === 0){

          console.error("Empty word:"+wordData[i]);
          invalidWord = true;
        }
      }
    });

    assertTrue(wordCount>0,"No words found");
    assertTrue(!invalidWord,"Invalid word found");
  }

  testFalse(){
    assertEquals(1,2,"Not Equal");
  }

}
