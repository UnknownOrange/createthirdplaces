export class SearchService{
  
  #searchRepository;

  constructor(searchRepository){
    this.#searchRepository = searchRepository;
  }

  search(params){
    return this.#searchRepository.search(params);
  }
}
