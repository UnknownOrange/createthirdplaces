
class PathInterestService {

	#collisionService;	
	#pathRepository;

	constructor(config){

		this.#collisionService = config.collisionService;
		this.#pathRepository = config.pathRepository;
	}

	getPathBuildConfig(entity){
		//TODO: Implement.
	}


}

export function createPathInterestService(){
	return new PathInterestService();
}
