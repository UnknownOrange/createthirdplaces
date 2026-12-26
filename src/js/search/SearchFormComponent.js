import {StaticComponent} from "/js/shared/lib/places-js-v0-1-2.js";

import {SearchRepository} from "./SearchRepository.js";
import {SEARCH_RESULT_STORE} from "./SearchResultStore";
import {SearchService} from "./SearchService.js";

export class SearchFormComponent extends StaticComponent {
  
  #searchService;

  constructor() {
    super();
    
    this.#searchService = 
      new SearchService(
        new SearchRepository()
      )

    const searchSite = ()=>{
      console.log("Search?");
      
      const searchText = document.getElementById("search-input").value;

      const searchResults = this.#searchService.search({
        searchText:searchText
      });
      
      console.log(searchResults);
      SEARCH_RESULT_STORE
        .updateStoreData({
          data:searchResults
        });
    }

    this.setClickEvents({
      searchSite:searchSite
    })
  }

  
}
