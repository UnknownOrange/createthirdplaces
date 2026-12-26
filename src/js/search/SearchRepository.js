import {INDEX} from "./Index.js"
export class SearchRepository {
  
  search(params){

    const directory = params.directory;
    const searchWords = new Set(params.searchText.split(" "));

    const results = [];
    Object.keys(INDEX).forEach((page)=>{
      const words = INDEX[page].words;

      let skipPage = false;

      if(page.startsWith("partials")){
        skipPage = true;
      }
      if(directory && !page.startsWith(directory)){
        skipPage = true;
      }

      const requiredWords = new Set(searchWords);

      if(!skipPage){
        let matches = 0;
        for(let i=0;i<words.length;i++){
          if(searchWords.has(words[i])){
            matches++;
            requiredWords.delete(words[i]);
          }
        }

        if(matches > 0 && requiredWords.size === 0){
          results.push({
            id: page,
            matches:matches,
            url:page
          });
        }
      }
    });
    return results;
  }
}
