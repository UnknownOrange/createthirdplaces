import {PAGE_LIST} from "./PageList.js";

const parseFile = (text)=>{
  const parser = new DOMParser();

  const doc = parser.parseFromString(text,"text/html");

  const pageContent = doc.querySelector("body").textContent;

  //Convert word list to set and back to remove
  //duplicates and invalid words.
  const lines = pageContent.split("\n");

  let wordList = [];
  for(let i=0;i<lines.length;i++){
    wordList=wordList.concat(lines[i].split(" "));
  }

  const wordSet = new Set();
  
  for(let i=0;i<wordList.length;i++){
    let wordToAdd = wordList[i];

    wordToAdd = wordToAdd.replace(/[^0-9a-z]/gi, '');
    if(wordToAdd.length>0){
      wordSet.add(wordToAdd);
    }
  }
  
  return {
    words:Array.from(wordSet)
  }
}
export async function createIndex(){

  const indexData = {};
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

      indexData[page]=wordData;

    } catch(error){
      console.error(error.message);
    }
  }
  return indexData;
}

createIndex();
