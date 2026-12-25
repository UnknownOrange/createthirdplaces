export class SearchService{
  
  #searchRepository;

  constructor(searchRepository){
    this.#searchRepository = searchRepository;
  }

  search(query){

    return this.#searchRepository.search();
  }
}
