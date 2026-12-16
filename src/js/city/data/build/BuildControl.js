class BuildControl {

	/**
		In this function, an enttity
		will determine if something
		should be built at current locatinon.   If true, then the entity will
		return an updater to start
		building something.
	**/
	getUpdater(entity){

		//TODO: Account for oter
		//entities.

		const pathConfig = getPathBuildCOnfig(entity);
		if(shouldBuildPath(entity,pathConfig).buildTime){
			return new ConstructionUpdater();
		}
	}

	getPathBuildConfig(entity){
			
		return false;

/*
			TODO

			-Check if any existing paths are being built in same location.
			-Check for existing paths.
			-If valid, get path build config and start building path.
		*/

		const pathData = getPathForLocation();
	
	}

	shouldBuildRoad(config){
		

	}

}
