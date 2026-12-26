import {
  assertEquals,
  assertObjectHasFields,
  assertResult,
  assertTrue,
  TestRunner,
} from "../../test/lib/Test.js";

import {SearchService} from "../../search/SearchService.js";
import {SearchRepository} from "../../search/SearchRepository.js";

export class SearchTests {

  #searchService;
  
  constructor() {
    this.#searchService = new SearchService(new SearchRepository());
  }

  getName() {
    return "search-tests";
  }
 
  testSearchValidResult(){

    const results = this.#searchService.search({
      searchText:"components"
    });

    assertTrue(results.length>0, "No results");
    assertTrue(this.#resultUrlHas(results,"tech/placesjs"),"missing result");
  }

  testSearchInOneDirectory(){

    const results = this.#searchService.search({
      searchText:"user",
      directory:"tech/placesjs"
    })

    assertTrue(this.#resultUrlHas(results,"tech/placesjs"),"Missing result");
    assertTrue(this.#resultUrlDoesNotHave(results,"events"),"Incorrect search result");
  }

  testSearchMultipleWords_allPresentInSearchResult(){ 
    const results = this.#searchService.search({
      searchText:"chess third place",
    })   

    assertEquals(results.length,3,"Results:"+JSON.stringify(results));
    assertTrue(this.#resultUrlHas(results,"about.html"),"missing result");
    assertTrue(this.#resultUrlHas(results,"localAdvocacyAndThirdPlaces.html"),"missing result");
    assertTrue(this.#resultUrlHas(results,"decentralizedEventHosting.html"),"missing result");
  }

  testSearch_withMultipleResults(){
    const results = this.#searchService.search({
      searchText:"user"
    })

    assertTrue(this.#resultUrlHas(results,"tech/placesjs"),"Missing result");
    assertTrue(this.#resultUrlHas(results,"events"),"Missing result");
  }
 
  #resultUrlHas(results,str){
    for(let i=0;i<results.length;i++){
      if(results[i].url.includes(str)){
        return true;
      }
    }
    return false;
  }

  #resultUrlDoesNotHave(results,str){
    for(let i=0;i<results.length;i++){
      if(results[i].url.includes(str)){
        return false;
      }
    }
    return true;
  }

}
