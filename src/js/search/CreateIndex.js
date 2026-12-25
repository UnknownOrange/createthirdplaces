import {PAGE_LIST} from "./PageList.js";

const parseFile = (text)=>{
  const parser = new DOMParser();

  const doc = parser.parseFromString(text,"text/html");

  const pageContent = doc.querySelector("body").textContent;

  //Convert word list to set and back to remove
  //duplicates.
  const words = new Set(pageContent.split(" "));
  return {
    words:Array.from(words)
  }
}
export async function createIndex(){


  const indexData = new Map();
  for(let i=0;i<PAGE_LIST.length;i++){
    const page = PAGE_LIST[i];


    const url = `http://localhost:8080/${page}`
    try {
      const response = await fetch(url);

      if(!response.ok){
        throw Error(`Response status: ${response.status}`);
      }

      const text = await response.text();

      const wordData = parseFile(text);

      indexData.set(page,{
        wordData:wordData
      });

      //console.log("Done");
    } catch(error){
      console.error(error.message);
    }
  }
  return indexData;
}
