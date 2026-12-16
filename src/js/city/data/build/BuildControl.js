class BuildControl {

	#pathInterestService;

	constructor(config){
		this.#pathInterestService = config.pathInterestService;
	}

	/**
		In this function, an enttity
		will determine if something
		should be built at current locatinon.   If true, then the entity will
		return an updater to start
		building something.
	**/
	getUpdater(config){


		const pathConfig = this.#pathInterestService.getBuildPathConfig(entity);
		if(pathConfig.buildTime){
			return new ConstructionUpdater();
		}
	}

	getPathBuildConfig(config){
		
		const {collisionService,entity}=config;


/*
			TODO

			-Check if any existing paths are being built in same location.
			-Check for existing paths.
			-If valid, get path build config and start building path.
		*/

		const pathData = getPathForLocation();
	
	}

}
