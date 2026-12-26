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
   
    console.log(JSON.stringify(index));
   
    let invalidWord = false;
    let validLinks = 0;
    let wordCount = 0;
   
    const keys = Object.keys(index);
    keys.forEach((key)=>{

      const value = index[key];
      if(key.endsWith(".html")){
        validLinks++;
      } else {
        console.log("Invalid index link:"+key);
      }
      const wordData = value.words;
      wordCount += wordData.length;
      for(let i=0;i<wordData.length;i++){

        if(wordData[i].length === 0){

          console.error("Empty word:"+wordData[i]);
          invalidWord = true;
        }
      }
    });

    assertTrue(keys.length>0,"Index is missing data");
    assertEquals(keys.length,validLinks,"Invalid links for index");
    assertTrue(wordCount>0,"No words found");
    assertTrue(!invalidWord,"Invalid word found");

    let indexContents = JSON.stringify(index);
    indexContents = `export const INDEX=${indexContents}`
    const blob = new Blob([JSON.stringify(index)], { type: 'text/js' });
    
    const url = URL.createObjectURL(blob);
    
    const a = document.createElement('a');
    
    a.href = url;
    a.download = 'Index.js';  
    a.click();
  }
}
