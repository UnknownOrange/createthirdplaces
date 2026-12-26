
class PathInterestService {

	#collisionService;	
	#pathRepository;

	
	constructor(config){

		this.#collisionService = config.collisionService;
		this.#pathRepository = config.pathRepository;
		
		config.store.subscribeWithCallback(this.update.bind(this));
	}

	getPathBuildConfig(entity){
		//TODO: Implement.
	}

	update(data){
		this.pathRepository.update(data);
	}


}

export function createPathInterestService(){
	return new PathInterestService();
}
